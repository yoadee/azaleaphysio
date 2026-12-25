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
await service('gym-wide', 'public/images/generated/clinic-about.jpg') // busy rehab gym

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
