"""Local tests with mocked model output. No network/model weights required."""
import os
import sys
import unittest
import types
from collections import deque
from pathlib import Path
from unittest.mock import patch

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import finsight_server as server


class BridgeTests(unittest.TestCase):
    def setUp(self):
        self.model = server.REGISTRY[1]
        self.single = {
            'id': 'test-1', 'type': 'predict', 'model_id': self.model['artifact_id'],
            'text': 'Saldo terpotong tetapi transfer gagal.',
        }

    def test_registry_has_36_models(self):
        self.assertEqual(len(server.REGISTRY), 36)
        self.assertEqual(len(server.available_models()), 36)

    def test_no_credential_leak_in_public_model_listing(self):
        self.assertEqual(set(server.available_models()[0]), {'model_id','name','phase','mode','family'})
        self.assertNotIn('HF_TOKEN', str(server.available_models()))

    def test_request_accepts_valid_single(self):
        kind, model, texts = server.verify_action(self.single)
        self.assertEqual(kind, 'predict')
        self.assertEqual(model['artifact_id'], self.model['artifact_id'])
        self.assertEqual(len(texts), 1)

    def test_rejects_invalid_batch(self):
        req = {**self.single, 'type':'batch', 'texts':['Ulasan '+str(i) for i in range(21)]}
        with self.assertRaises(server.UserFacingError): server.verify_action(req)

    def test_rejects_empty_or_oversized_text(self):
        with self.assertRaises(server.UserFacingError): server.verify_action({**self.single, 'text':' '})
        with self.assertRaises(server.UserFacingError): server.verify_action({**self.single, 'text':'x'*5001})

    def test_family_filter(self):
        with patch.dict(os.environ, {'FINSIGHT_ALLOWED_FAMILIES':'lr,dt'}):
            names=server.available_models()
            self.assertTrue(names)
            self.assertTrue(all(x['family'] in {'lr','dt'} for x in names))
            self.assertLess(len(names), 36)

    def test_error_when_token_not_configured(self):
        with patch.dict(os.environ, {'HF_TOKEN':'', 'FINSIGHT_MODEL_DIR':''}):
            result=server.process_action(self.single)
        self.assertFalse(result['ok'])
        self.assertIn('HF_TOKEN', result['error'])

    def test_actual_bridge_shape_with_mocked_predict(self):
        mock=types.ModuleType('engine')
        mock.normalize_model_v2=lambda t:t.lower()
        mock.predict=lambda m, texts, conn, tok: np.tile(np.array([[1.,0,0,0]]*6), (len(texts),1,1))
        with patch.dict(sys.modules, {'engine':mock}), patch.dict(os.environ, {'HF_TOKEN':'fake-test-token'}):
            out=server.process_action(self.single)
        self.assertTrue(out['ok'], out)
        self.assertEqual(out['id'], self.single['id'])
        self.assertEqual(len(out['payload']['result']['aspects']),6)
        self.assertEqual(out['payload']['result']['normalized'],'saldo terpotong tetapi transfer gagal.')
        self.assertEqual(out['payload']['result']['aspects'][0]['probabilities'],[1.0,0.0,0.0,0.0])
        self.assertNotIn('fake-test-token', str(out))

    def test_batch_reply_with_mocked_predict(self):
        mock=types.ModuleType('engine')
        mock.normalize_model_v2=lambda t:t.lower()
        mock.predict=lambda m, texts, conn, tok: np.tile(np.array([[1.,0,0,0]]*6), (len(texts),1,1))
        with patch.dict(sys.modules, {'engine':mock}), patch.dict(os.environ, {'HF_TOKEN':'fake-test-token'}):
            out=server.process_action({**self.single, 'type':'batch', 'texts':['Ulasan satu','Ulasan dua']})
        self.assertTrue(out['ok'], out)
        self.assertEqual(out['payload']['count'],2)
        self.assertEqual(len(out['payload']['results']),2)

    def test_access_check_requires_credentials(self):
        with patch.dict(os.environ, {'HF_TOKEN':'', 'FINSIGHT_MODEL_DIR':''}):
            result = server.process_action({'id':'access-1','type':'check_access','model_id':self.model['artifact_id']})
        self.assertFalse(result['ok'])
        self.assertIn('HF_TOKEN', result['error'])

    def test_access_check_uses_local_model_directory(self):
        import tempfile
        with tempfile.TemporaryDirectory() as d:
            (Path(d)/self.model['artifact_id']).mkdir()
            with patch.dict(os.environ, {'HF_TOKEN':'', 'FINSIGHT_MODEL_DIR':d}):
                result=server.process_action({'id':'access-2','type':'check_access','model_id':self.model['artifact_id']})
            self.assertTrue(result['ok'], result)
            self.assertTrue(result['payload']['accessible'])

    def test_access_check_rejects_unregistered_model(self):
        result=server.process_action({'id':'access-3','type':'check_access','model_id':'0123456789abcdef'})
        self.assertFalse(result['ok'])

    def test_soft_rate_limit(self):
        bucket=deque([100.0]*8)
        with patch('finsight_server.time.monotonic', return_value=101.0):
            out=server.process_action(self.single,bucket)
        self.assertFalse(out['ok'])
        self.assertIn('Batas 8',out['error'])


if __name__=='__main__': unittest.main()
