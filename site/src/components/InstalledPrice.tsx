import './installed-price.css';
import type {Job} from '../lib/jobs';

const usd = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', minimumFractionDigits:0});

export default function InstalledPrice({job}:{job:Job}) {
  const amount = job.installedPrice;
  const supplied = /\b(?:homeowner|owner|customer)[ -]supplied\b/i.test([job.workPerformed, job.description].join(' '));
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) return null;
  return <span className="whb-job-price">Installed price <strong>{usd.format(amount)}</strong>{supplied && <small>Homeowner supplied the unit</small>}</span>;
}
