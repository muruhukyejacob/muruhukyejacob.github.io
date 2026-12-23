"""Synthetic data for the example maternal and child health services dashboard.
Fictional districts and facilities; values are simulated (seed 2027) and describe no real programme."""
import json, random, math
random.seed(2027)
districts = {'Northvale': (0.86, 0.9), 'Eastridge': (0.74, 0.8), 'Lakeshore': (0.68, 0.72), 'Westfield': (0.80, 0.86), 'Hillcrest': (0.62, 0.66)}
levels = [('Hospital', 1.10, 520), ('HC IV', 1.0, 340), ('HC III', 0.92, 210), ('HC II', 0.80, 120)]
months = [f'2026-{m:02d}' for m in range(1, 13)]
rows, facilities = [], []
for d, (base, rep) in districts.items():
    for lvl, mult, pop in levels:
        f = f'{d} {lvl}'; facilities.append({'facility': f, 'district': d, 'level': lvl})
        fe = random.gauss(0, .05)
        for i, m in enumerate(months):
            trend = .012 * i  # gradual improvement across the year
            season = -.04 if m in ('2026-04', '2026-05', '2026-10', '2026-11') else 0  # rainy-season dip
            exp_preg = max(20, round(pop / 12 * random.uniform(.92, 1.08)))
            u1 = max(18, round(exp_preg * .96))
            def cov(b, sd=.05):
                return min(1.08, max(.2, (b + trend + season + fe) * mult + random.gauss(0, sd)))
            anc1 = round(exp_preg * cov(base + .14, .04))
            anc4 = min(anc1, round(exp_preg * cov(base - .08)))
            deliv = round(exp_preg * cov(base - .04 if lvl in ('Hospital', 'HC IV') else base - .16))
            penta3 = round(u1 * cov(base + .06))
            stock = max(0, round(random.expovariate(1 / (6 * (1.15 - base))) - 1)) if random.random() < .45 else 0
            rows.append({'month': m, 'district': d, 'facility': f, 'expected_pregnancies': exp_preg, 'anc1': anc1, 'anc4': anc4,
                         'facility_deliveries': deliv, 'under1_target': u1, 'penta3': penta3,
                         'report_on_time': random.random() < min(.98, rep + .01 * i), 'stockout_days': min(stock, 30)})
out = {'note': 'All names and figures are simulated for demonstration. Districts and facilities are fictional and the data describe no real programme.',
       'targets': {'anc4': 70, 'facility_deliveries': 75, 'penta3': 90, 'report_on_time': 90},
       'months': months, 'districts': list(districts), 'facilities': facilities, 'rows': rows}
json.dump(out, open('src/data/demo/health-services.json', 'w'), separators=(',', ':'))
t = lambda k, den: round(100 * sum(r[k] for r in rows) / sum(r[den] for r in rows), 1)
print(len(rows), 'rows', t('anc4', 'expected_pregnancies'), t('facility_deliveries', 'expected_pregnancies'), t('penta3', 'under1_target'),
      round(100 * sum(r['report_on_time'] for r in rows) / len(rows), 1))
