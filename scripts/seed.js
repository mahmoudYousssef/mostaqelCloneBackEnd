/* Seed demo data for the Mostaqel API.
 *
 * Usage:
 *   MYDB="mongodb+srv://..." node scripts/seed.js          # insert demo data once
 *   MYDB="mongodb+srv://..." node scripts/seed.js --force  # wipe and re-insert
 *
 * Every seeded account uses an @mostaqel.demo email, which is how the script
 * recognises its own rows. Nothing outside those rows is touched.
 */
require('dotenv').config();
const mongoose = require('mongoose');

const User = require('../models/users');
const Category = require('../models/categories');
const Skill = require('../models/skills');
const Project = require('../models/project');
const Proposal = require('../models/proposals');
const Review = require('../models/reviews');
const Portfolio = require('../models/portfolio');

const DEMO_DOMAIN = 'mostaqel.demo';
const DEMO_PASSWORD = 'Demo1234!';
const force = process.argv.includes('--force');

const img = (seed) => `https://picsum.photos/seed/${seed}/640/420`;

async function wipe() {
  const demoUsers = await User.find({ email: new RegExp(`@${DEMO_DOMAIN}$`) }).select('_id');
  const ids = demoUsers.map((u) => u._id);
  await Proposal.deleteMany({ freelancer: { $in: ids } });
  await Review.deleteMany({ freelancer: { $in: ids } });
  await Portfolio.deleteMany({ freelancerId: { $in: ids } });
  await Project.deleteMany({ client: { $in: ids } });
  await User.deleteMany({ _id: { $in: ids } });
  console.log(`removed ${ids.length} demo accounts and their projects, proposals, reviews and portfolio items`);
}

async function main() {
  const uri = process.env.MYDB;
  if (!uri) {
    console.error('MYDB is not set');
    process.exit(1);
  }
  await mongoose.connect(uri);

  const existing = await User.countDocuments({ email: new RegExp(`@${DEMO_DOMAIN}$`) });
  if (existing > 0 && !force) {
    console.log(`already seeded (${existing} demo accounts). Pass --force to wipe and re-insert.`);
    await mongoose.disconnect();
    return;
  }
  if (existing > 0) await wipe();

  const categories = {};
  for (const name of ['Web Development', 'Mobile Development', 'Design', 'Writing', 'Marketing']) {
    categories[name] = await Category.create({ name });
  }

  const skills = {};
  for (const [name, cat] of [
    ['React', 'Web Development'],
    ['Next.js', 'Web Development'],
    ['Node.js', 'Web Development'],
    ['Express', 'Web Development'],
    ['MongoDB', 'Web Development'],
    ['TypeScript', 'Web Development'],
    ['Figma', 'Design'],
    ['Flutter', 'Mobile Development'],
    ['SEO Writing', 'Writing'],
    ['Django', 'Web Development'],
  ]) {
    skills[name] = await Skill.create({ name, category: categories[cat]._id });
  }

  const clientNour = await User.create({
    firstName: 'Nour', lastName: 'Hassan', email: `nour.hassan@${DEMO_DOMAIN}`,
    password: DEMO_PASSWORD, role: 'client', jobtitle: 'Product manager',
    profileName: 'nourhassan', country: 'Egypt', location: 'Cairo', bio: 'Building a small delivery startup in Cairo.',
  });
  const clientOmar = await User.create({
    firstName: 'Omar', lastName: 'Adel', email: `omar.adel@${DEMO_DOMAIN}`,
    password: DEMO_PASSWORD, role: 'client', jobtitle: 'Founder',
    profileName: 'omaradel', country: 'Egypt', location: 'Alexandria', bio: 'Founder of an online learning platform.',
  });

  const sara = await User.create({
    firstName: 'Sara', lastName: 'Ibrahim', email: `sara.ibrahim@${DEMO_DOMAIN}`,
    password: DEMO_PASSWORD, role: 'freelancer', jobtitle: 'Frontend developer',
    profileName: 'saraibrahim', country: 'Egypt', location: 'Cairo',
    bio: 'React and Next.js developer. I build fast, accessible dashboards and marketing sites.',
    hourlyRate: 18, languages: 'Arabic, English', isVerified: true, completedProjects: 12,
    skills: [skills.React._id, skills['Next.js']._id, skills.TypeScript._id],
    category: categories['Web Development']._id,
  });
  const youssef = await User.create({
    firstName: 'Youssef', lastName: 'Kamal', email: `youssef.kamal@${DEMO_DOMAIN}`,
    password: DEMO_PASSWORD, role: 'freelancer', jobtitle: 'Full-stack developer',
    profileName: 'youssefkamal', country: 'Egypt', location: 'Giza',
    bio: 'MERN stack developer. APIs, payments integrations and admin dashboards.',
    hourlyRate: 22, languages: 'Arabic, English', isVerified: true, completedProjects: 20,
    skills: [skills['Node.js']._id, skills.Express._id, skills.MongoDB._id, skills.React._id],
    category: categories['Web Development']._id,
  });
  const mariam = await User.create({
    firstName: 'Mariam', lastName: 'Fathy', email: `mariam.fathy@${DEMO_DOMAIN}`,
    password: DEMO_PASSWORD, role: 'freelancer', jobtitle: 'Product designer',
    profileName: 'mariamfathy', country: 'Egypt', location: 'Cairo',
    bio: 'UI and UX design in Figma, from wireframes to a shipped design system.',
    hourlyRate: 15, languages: 'Arabic, English', isVerified: true, completedProjects: 8,
    skills: [skills.Figma._id], category: categories.Design._id,
  });
  const karim = await User.create({
    firstName: 'Karim', lastName: 'Samir', email: `karim.samir@${DEMO_DOMAIN}`,
    password: DEMO_PASSWORD, role: 'freelancer', jobtitle: 'Backend developer',
    profileName: 'karimsamir', country: 'Egypt', location: 'Mansoura',
    bio: 'Python and Node.js backends, data models and deployment.',
    hourlyRate: 20, languages: 'Arabic, English', isVerified: false, completedProjects: 6,
    skills: [skills.Django._id, skills['Node.js']._id, skills.MongoDB._id],
    category: categories['Web Development']._id,
  });

  const projects = [];
  projects.push(await Project.create({
    title: 'Dashboard for a delivery startup',
    description: 'A React dashboard for our operations team: live order list, driver assignment, daily revenue chart. We already have a REST API documented in Swagger.',
    client: clientNour._id, category: categories['Web Development']._id,
    skills: [skills.React._id, skills.TypeScript._id], budget: { min: 400, max: 700 },
    deliveryTime: '3 weeks', status: 'open',
  }));
  projects.push(await Project.create({
    title: 'Landing page for an online course',
    description: 'Single page Next.js landing page with a pricing section, testimonials and a signup form that posts to our API. Arabic and English.',
    client: clientOmar._id, category: categories['Web Development']._id,
    skills: [skills['Next.js']._id, skills.React._id], budget: { min: 150, max: 300 },
    deliveryTime: '10 days', status: 'open',
  }));
  projects.push(await Project.create({
    title: 'Design system for a booking app',
    description: 'Colour palette, typography scale, and components for buttons, inputs, cards and modals, delivered as a Figma library.',
    client: clientNour._id, category: categories.Design._id,
    skills: [skills.Figma._id], budget: { min: 250, max: 450 },
    deliveryTime: '2 weeks', status: 'open',
  }));
  const apiProject = await Project.create({
    title: 'Payments API for a marketplace',
    description: 'Escrow style payments API with Stripe test mode, transaction history and platform fees.',
    client: clientOmar._id, category: categories['Web Development']._id,
    skills: [skills['Node.js']._id, skills.Express._id, skills.MongoDB._id],
    budget: { min: 500, max: 900 }, deliveryTime: '4 weeks', status: 'completed',
    agreedAmount: 750, paymentStatus: 'RELEASED',
  });
  projects.push(apiProject);
  const designProject = await Project.create({
    title: 'Mobile app UI refresh',
    description: 'Refresh the UI of our Flutter app: new colour palette, spacing scale and a rebuilt home screen.',
    client: clientNour._id, category: categories['Mobile Development']._id,
    skills: [skills.Flutter._id, skills.Figma._id], budget: { min: 300, max: 500 },
    deliveryTime: '3 weeks', status: 'in_progress', agreedAmount: 420, paymentStatus: 'ESCROW',
  });
  projects.push(designProject);

  const proposals = [];
  proposals.push(await Proposal.create({
    project: projects[0]._id, freelancer: sara._id, amount: 600, deliveryTime: 21,
    receivables: 600,
    proposal: 'I have built three operations dashboards in React with charts and role based views. I can start on Monday and deliver in three weeks with a staging link from week one.',
  }));
  proposals.push(await Proposal.create({
    project: projects[0]._id, freelancer: youssef._id, amount: 680, deliveryTime: 18,
    receivables: 680,
    proposal: 'Full-stack offer: I can wire the dashboard straight to your existing API and add the driver assignment flow end to end.',
  }));
  proposals.push(await Proposal.create({
    project: projects[1]._id, freelancer: sara._id, amount: 240, deliveryTime: 10,
    receivables: 240,
    proposal: 'Next.js landing page with both languages, a Lighthouse score above 95 and the signup form posting to your endpoint.',
  }));
  proposals.push(await Proposal.create({
    project: projects[2]._id, freelancer: mariam._id, amount: 380, deliveryTime: 14,
    receivables: 380,
    proposal: 'I will deliver a Figma library with tokens, components and usage notes, plus one round of revisions.',
  }));
  proposals.push(await Proposal.create({
    project: projects[3]._id, freelancer: youssef._id, amount: 750, deliveryTime: 28,
    receivables: 750,
    proposal: 'Stripe test mode, escrow flow, platform fee and a transaction ledger. I have shipped this pattern before.',
    status: 'accepted',
  }));

  await Project.updateOne({ _id: projects[0]._id }, { proposals: [proposals[0]._id, proposals[1]._id] });
  await Project.updateOne({ _id: projects[1]._id }, { proposals: [proposals[2]._id] });
  await Project.updateOne({ _id: projects[2]._id }, { proposals: [proposals[3]._id] });
  await Project.updateOne(
    { _id: projects[3]._id },
    { proposals: [proposals[4]._id], acceptedProposal: proposals[4]._id, platformFee: 112.5 }
  );
  await User.updateOne({ _id: sara._id }, { proposals: [proposals[0]._id, proposals[2]._id] });
  await User.updateOne({ _id: youssef._id }, { proposals: [proposals[1]._id, proposals[4]._id] });
  await User.updateOne({ _id: mariam._id }, { proposals: [proposals[3]._id] });

  await Review.create({
    freelancer: youssef._id, client: clientOmar._id, project: apiProject._id,
    professionalism: 5, communication: 5, qualityOfWork: 5, expertise: 4,
    onTimeDelivery: 5, wouldHireAgain: 5,
    comment: 'Delivered the payments API a day early and documented every endpoint. Clear updates every morning.',
  });
  await Review.create({
    freelancer: sara._id, client: clientNour._id, project: designProject._id,
    professionalism: 5, communication: 4, qualityOfWork: 4, expertise: 4,
    onTimeDelivery: 4, wouldHireAgain: 5,
    comment: 'Fast, responsive and easy to work with. The dashboard is already used by our team every day.',
  });

  for (const [user, items] of [
    [sara, [
      { title: 'Orders dashboard', description: 'React dashboard with live order status, filters and a revenue chart.', image: img('sara-orders') },
      { title: 'Marketing site', description: 'Next.js marketing site with bilingual content and a CMS driven blog.', image: img('sara-site') },
    ]],
    [youssef, [
      { title: 'Payments API', description: 'Express and MongoDB API with Stripe test mode, escrow and a transaction ledger.', image: img('youssef-api') },
      { title: 'Marketplace admin', description: 'Admin panel for a freelance marketplace: users, projects, disputes and payouts.', image: img('youssef-admin') },
    ]],
    [mariam, [
      { title: 'Booking app design system', description: 'Figma library with tokens, components and usage documentation.', image: img('mariam-system') },
    ]],
    [karim, [
      { title: 'Learning platform backend', description: 'Django API for courses, enrollments and progress tracking.', image: img('karim-api') },
    ]],
  ]) {
    const created = [];
    for (const item of items) {
      created.push((await Portfolio.create({ ...item, freelancerId: user._id }))._id);
    }
    await User.updateOne({ _id: user._id }, { portfolio: created });
  }

  const counts = {
    users: await User.countDocuments(),
    projects: await Project.countDocuments(),
    proposals: await Proposal.countDocuments(),
    reviews: await Review.countDocuments(),
    skills: await Skill.countDocuments(),
    categories: await Category.countDocuments(),
  };
  console.log('seed complete', counts);
  console.log(`demo login: sara.ibrahim@${DEMO_DOMAIN} / ${DEMO_PASSWORD} (freelancer), nour.hassan@${DEMO_DOMAIN} / ${DEMO_PASSWORD} (client)`);
  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
