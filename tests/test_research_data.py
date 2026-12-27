"""Validate public research aggregates independently of model weights."""
import json
import unittest
from pathlib import Path

DATA = Path(__file__).resolve().parents[1] / 'src' / 'data'

def load(filename):
    return json.loads((DATA / filename).read_text(encoding='utf-8'))

class ResearchDataTests(unittest.TestCase):
    def test_manifest_counts(self):
        x = load('researchManifest.json')
        self.assertEqual([x[k] for k in ['raw_reviews','clean_reviews','gold_labels','training_gold','test_id','test_ood']], [100000,68549,1098,789,184,125])
        self.assertEqual(x['research_configurations'],44)
        self.assertEqual(x['research_evaluations'],292)

    def test_inference_and_evaluation_registry_separated(self):
        research=load('modelRegistry.json');inference=load('inferenceRegistry.json')
        self.assertEqual(len(research),44)
        self.assertEqual(len(inference),36)
        self.assertTrue(set(x['id'] for x in research).isdisjoint(set(x['id'] for x in inference)))
        for entry in research:
            self.assertEqual(set(entry['idMetrics']),set(entry['oodMetrics']))
            self.assertTrue(1<=entry['seedCount']<=5)
            self.assertTrue(0<=entry['idMetrics']['F1_pasangan']<=1)
            self.assertTrue(0<=entry['oodMetrics']['F1_pasangan']<=1)

    def test_runs_match_aggregate(self):
        runs=load('researchRuns.json');registry=load('modelRegistry.json')
        self.assertEqual(len(runs),292)
        for row in registry:
            for split,field in [('test_id','idMetrics'),('test_ood','oodMetrics')]:
                subset=[r['F1_pasangan'] for r in runs if r['model']==row['name'] and r['aug']==row['mode'] and r['uji']==split]
                self.assertEqual(len(subset),row['seedCount'])
                self.assertAlmostEqual(sum(subset)/len(subset),row[field]['F1_pasangan'],places=10)

    def test_label_distributions(self):
        apps=load('rawDistributions.json');appcounts=load('datasetAppCounts.json')
        self.assertEqual(len(apps),10)
        self.assertEqual(sum(a[1] for a in appcounts),68549)
        manual=model=0
        for app in apps:
            for srcidx in [1,2]:
                amounts=[sum(x) for x in app[srcidx]]
                self.assertEqual(len(set(amounts)),1)
            manual+=sum(app[1][0]);model+=sum(app[2][0])
        self.assertEqual(manual,1098)
        self.assertEqual(model,67451)

    def test_classification_report_and_images(self):
        self.assertGreaterEqual(len(load('classificationReports.json')),60)
        for split in ('test_id','test_ood'):
            p=DATA.parent/'assets'/f'cm_terbaik_per_aspek_{split}.png'
            self.assertTrue(p.is_file())
            self.assertGreater(p.stat().st_size,10000)

if __name__=='__main__':unittest.main()
