"""Render the static PDF version of the example survey-monitoring dashboard.

Usage: python3 scripts/make-dashboard-pdf.py
Reads  src/data/demo/survey-monitoring.json (synthetic data)
Writes public/dashboards/Survey_Monitoring_Dashboard_Example.pdf
"""
import collections, datetime, json, os
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib import font_manager as fm
from matplotlib.patches import FancyBboxPatch

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = json.load(open(os.path.join(ROOT, 'src/data/demo/survey-monitoring.json')))
recs = D['records']; target = sum(D['targets'].values())
start = datetime.date.fromisoformat(D['start']); days = [start + datetime.timedelta(i) for i in range(D['days'])]
work = sum(1 for d in days if d.weekday() != 6); pace = target / work
cnt = collections.Counter(r['date'] for r in recs); daily = [cnt.get(d.isoformat(), 0) for d in days]
ens = collections.Counter(r['enumerator'] for r in recs); fl = collections.Counter(r['enumerator'] for r in recs if r['issue'])
flags = [r for r in recs if r['issue']]; crit = sum(1 for r in flags if r['severity'] == 'critical')
comp = 100 * sum(r['complete'] for r in recs) / len(recs); avg = sum(r['duration'] for r in recs) / len(recs)

for f in fm.findSystemFonts():
    if 'Inter' in os.path.basename(f):
        fm.fontManager.addfont(f)
plt.rcParams.update({'font.family': ['Inter', 'DejaVu Sans'], 'font.size': 9, 'axes.edgecolor': '#cccccc',
                     'xtick.color': '#666666', 'ytick.color': '#666666'})
BLUE, INK, MUTED, NAVY, RED = '#257de0', '#191919', '#666666', '#0e2a47', '#dc3c3d'

fig = plt.figure(figsize=(11.69, 8.27))  # A4 landscape
fig.text(0.04, 0.95, 'Household survey field-monitoring dashboard', fontsize=18, fontweight='bold', color=NAVY)
fig.text(0.04, 0.92, f"Fieldwork {days[0].strftime('%d %b')} – {days[-1].strftime('%d %b %Y')} · all districts · prepared by Muruhukye Jacob", fontsize=10, color=MUTED)
fig.text(0.96, 0.95, 'EXAMPLE — SYNTHETIC DATA', fontsize=10, fontweight='bold', color='#9c5d0c', ha='right')

tiles = [('Interviews vs target', f'{len(recs)} / {target}', f'{round(100 * len(recs) / target)}% of target reached'),
         ('Complete interviews', f'{comp:.1f}%', f'{len(recs)} interviews'),
         ('Records to review', f'{len(flags)}', f'{crit} critical · {len(flags) - crit} warnings'),
         ('Average interview length', f'{avg:.0f} min', 'Under 15 min is flagged')]
for i, (a, b, c) in enumerate(tiles):
    x = 0.04 + i * 0.235
    fig.patches.append(FancyBboxPatch((x, 0.765), 0.215, 0.12, boxstyle='round,pad=0,rounding_size=0.01',
                                      transform=fig.transFigure, fc='white', ec='#e3e6ea'))
    fig.text(x + 0.012, 0.86, a, fontsize=9, color=MUTED, fontweight='bold')
    fig.text(x + 0.012, 0.81, b, fontsize=20, fontweight='bold', color=INK)
    fig.text(x + 0.012, 0.78, c, fontsize=8.5, color=MUTED)

ax = fig.add_axes([0.06, 0.42, 0.52, 0.3])
ax.plot(range(len(days)), daily, color=BLUE, lw=2)
ax.axhline(pace, color=MUTED, ls=(0, (5, 4)), lw=1.2)
ax.text(len(days) - 1, pace + 0.8, f'Target pace {pace:.1f}/day', ha='right', color=MUTED, fontsize=8.5)
ax.set_xticks(range(0, len(days), 3))
ax.set_xticklabels([days[i].strftime('%d %b') for i in range(0, len(days), 3)])
ax.set_title('Interviews per day (Sundays are rest days)', loc='left', fontsize=11, fontweight='bold', color=INK)
ax.grid(axis='y', color='#e7e7e7'); ax.set_axisbelow(True)
for s in ['top', 'right']:
    ax.spines[s].set_visible(False)

ax2 = fig.add_axes([0.66, 0.42, 0.3, 0.3])
order = sorted(ens, key=lambda e: ens[e])
ax2.barh(order, [ens[e] for e in order], color=BLUE, height=0.6)
for i, e in enumerate(order):
    ax2.text(ens[e] + 1, i, f'{ens[e]}' + (f' · {fl[e]} to review' if fl[e] else ''), va='center', fontsize=8, color=INK)
ax2.set_title('Interviews by enumerator', loc='left', fontsize=11, fontweight='bold', color=INK)
ax2.set_xlim(0, max(ens.values()) * 1.45); ax2.tick_params(axis='x', labelsize=8)
for s in ['top', 'right']:
    ax2.spines[s].set_visible(False)

fig.text(0.04, 0.34, 'Critical records to fix first', fontsize=11, fontweight='bold', color=INK)
rows = sorted([r for r in flags if r['severity'] == 'critical'], key=lambda r: r['date'], reverse=True)[:9]
xs = [0.04, 0.15, 0.25, 0.37, 0.48, 0.78]
for x, c in zip(xs, ['Record', 'Date', 'District', 'Enumerator', 'Issue', 'Severity']):
    fig.text(x, 0.31, c, fontsize=9, fontweight='bold', color=MUTED)
for j, r in enumerate(rows):
    y = 0.285 - j * 0.026
    vals = [r['id'], datetime.date.fromisoformat(r['date']).strftime('%d %b'), r['district'], r['enumerator'], r['issue']]
    for x, v in zip(xs, vals):
        fig.text(x, y, v, fontsize=9, color=INK)
    fig.text(xs[-1], y, '✖ Critical', fontsize=9, color=RED, fontweight='bold')

fig.text(0.04, 0.03, 'Synthetic demonstration data generated for this example; it does not describe any real study. '
         'Interactive version: muruhukyejacob.github.io/skills/dashboards/survey-monitoring/', fontsize=8, color=MUTED)
out = os.path.join(ROOT, 'public/dashboards/Survey_Monitoring_Dashboard_Example.pdf')
os.makedirs(os.path.dirname(out), exist_ok=True)
fig.savefig(out)
print('Wrote', out)
