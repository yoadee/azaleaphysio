// Round 3 (2026-12-25): sports-medicine direction after Mary's "looks like a spa"
// feedback. Sources are Nano Banana 3 renders in gitignored scripts/gen/r3/
// (prompts in scripts/gen/r3/run.mjs). Same subtle warm grade as round 2 so the
// cool renders sit on the warm-stone palette.
import sharp from 'sharp'

const warm = (p) =>
  p.recomb([[1.03, 0, 0], [0, 1.0, 0], [0, 0, 0.97]]).modulate({ saturation: 0.97 })
const src = (n) => `scripts/gen/r3/${n}.jpeg`

async function service(n, out) {
  const i = await warm(sharp(src(n)).resize(1760, 990, { fit: 'cover' }))
    .jpeg({ quality: 82, progressive: true, mozjpeg: true })
    .toFile(out)
  console.log(`${out}  ${(i.size / 1024).toFixed(0)}KB`)
}
async function cover(n, name) {
  const out = `public/blog-covers/${name}.webp`
  const i = await warm(sharp(src(n)).resize(1280, 714, { fit: 'cover' })).webp({ quality: 80 }).toFile(out)
  console.log(`${out}  ${(i.size / 1024).toFixed(0)}KB`)
}

// Service pages + home about
await service('1-squat', 'public/images/generated/services/physiotherapy.jpg') // coached step-down
await service('3-osteo', 'public/images/generated/services/osteopathy.jpg') // seated spine assessment
await service('mobility', 'public/images/generated/services/yoga-therapy.jpg') // coached mobility lunge
// (home about is now the portrait render written in round 4 below)

// Blog covers
const covers = {
  icbc: 'treatment-plan', stairs: 'forest-stairs', whiplash: 'neck-assessment', car: 'driver-neck',
  'active-rehab': 'cable-row', worksafe: 'lifting-assessment', referral: 'clinic-welcome',
  compare: 'spine-model', 'first-visit': 'knee-measurement', cost: 'payment', 'low-back': 'seawall-back',
  'neck-desk': 'desk-neck', sciatica: 'leg-raise', shoulder: 'shoulder-band',
  'knee-replacement': 'rehab-bike', '6-elbow': 'tennis-elbow', '5-trail': 'trail-runner',
  balance: 'balance-pad', consult: 'consultation',
}
for (const [n, name] of Object.entries(covers)) await cover(n, name)
console.log('done')

// Round 4: portrait home hero + about, and one header image per condition page.
import { mkdirSync } from 'node:fs'
async function portrait(n, out, w, h) {
  const i = await warm(sharp(src(n)).resize(w, h, { fit: 'cover' }))
    .jpeg({ quality: 82, progressive: true, mozjpeg: true })
    .toFile(out)
  console.log(`${out}  ${(i.size / 1024).toFixed(0)}KB`)
}
await portrait('home-hero', 'public/images/generated/home-hero.jpg', 1400, 2100)
await portrait('home-about', 'public/images/generated/home-about.jpg', 1400, 1867)
mkdirSync('public/images/generated/conditions', { recursive: true })
for (const slug of [
  'back-neck-pain', 'knee-pain', 'shoulder-injuries', 'car-accident-icbc', 'whiplash', 'sports-injuries',
  'post-surgical-rehab', 'workplace-injuries', 'arthritis-joint-pain', 'headaches-jaw-pain', 'balance-mobility',
  'sciatica', 'tennis-elbow', 'plantar-fasciitis', 'golf-injury', 'ski-snowboard-injury',
]) await service(`c-${slug}`, `public/images/generated/conditions/${slug}.jpg`)
await service('gait', 'public/images/generated/conditions/index.jpg')
console.log('round 4 done')
