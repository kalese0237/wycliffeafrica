/**
 * Fills in full profile content for five missionaries that were published as
 * name+place-only skeletons (Rasoambola, Razafinjatoniary, Muchesia, Marara,
 * Warachi). Also corrects three names the skeleton batch had wrong: Onesmas (not
 * "Onessmas") Muchesia, Martin & Chun (not "Faith") Marara, and Razafinjatoniary
 * (not "Razafinjatoniry"). Each gets a new slug to match, and next.config.ts
 * redirects the old URLs. Record ids stay as they were.
 *
 * Expects the `prayerPoints` field to exist already
 * (scripts/update-missionary-profiles-sep2026.mjs creates it).
 *
 * Safe to re-run: missionaries are patched by `id`.
 *
 * Usage (static admin token):
 *   DIRECTUS_URL=https://directus-production-3ac1.up.railway.app \
 *   DIRECTUS_ADMIN_TOKEN=... \
 *   node scripts/update-missionary-profiles-oct2026.mjs
 *
 * Usage (email/password login, any Directus admin account):
 *   DIRECTUS_URL=https://directus-production-3ac1.up.railway.app \
 *   ADMIN_EMAIL=... ADMIN_PASSWORD=... \
 *   node scripts/update-missionary-profiles-oct2026.mjs
 */

const DIRECTUS_URL = process.env.DIRECTUS_URL?.replace(/\/$/, "");
let adminToken = process.env.DIRECTUS_ADMIN_TOKEN ?? null;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!DIRECTUS_URL || (!adminToken && !(ADMIN_EMAIL && ADMIN_PASSWORD))) {
  console.error("Set DIRECTUS_URL, and either DIRECTUS_ADMIN_TOKEN or ADMIN_EMAIL + ADMIN_PASSWORD.");
  process.exit(1);
}

const MISSIONARIES = [
  {
    id: "rasoambola",
    slug: "vonjitiana-rasoambola",
    status: "published",
    name: "Vonjitiana Rasoambola",
    place: "Madagascar",
    roles: "Bible Translation Consultant – SIL Southern Africa",
    intro:
      "Vonjitiana Rasoambola is from Madagascar, where she serves translation projects as a Bible Translation Consultant. She joined Wycliffe Africa in 2017 and today supports teams translating Scripture into several Malagasy languages.",
    bio: [
      "Her journey into Bible translation grew out of a desire to use what God had already placed in her hands. After completing her studies in translation and later in theology, Vonjitiana began looking for a way to serve God with what she had learned. She wanted to be useful for God's Kingdom, but she was not yet sure what that would look like. Then she discovered Wycliffe Africa.",
      "For Vonjitiana, it was an unexpected opportunity that brought together two things God had been cultivating in her life: her training in translation and her growing passion for Scripture. Looking back, she sees how God was quietly preparing her through each stage of her studies. Finding Wycliffe Africa became the door she had been praying and searching for, and the start of a journey she could never have planned for herself.",
      "Vonjitiana serves as a Bible Translation Consultant with SIL in Southern Africa, supporting translation teams working in several Malagasy languages, including Antemoro and Tanala. Much of her ministry takes place behind the scenes. She checks Scripture with translators, helps them work through difficult passages, and supports them in communicating God's Word accurately and naturally in their own languages. She also trains and mentors Consultants in Training, encouraging them in both their work and their calling.",
      "At the heart of her ministry is a simple conviction: God's Word matters, and people should be able to hear it in a language that speaks to their hearts. She is especially encouraged when she sees translators grow in confidence and understanding. For her, the impact lies not only in the Scriptures being translated, but also in the people being equipped to carry that work forward within their own language communities.",
      "Her journey has not been without doubts or difficult seasons, and there have been times when she wondered whether she was in the right place. Yet again and again, God has reminded her that He called her and that she is where He wants her to be. Sometimes the reminder has come through a person, sometimes through a situation or a timely word from Scripture. She calls these moments little \"God winks\": small but timely reminders of God's presence and faithfulness.",
      "Vonjitiana considers it a privilege to help make God's Word accessible to people in their own languages, and she is grateful for everyone who walks alongside her through prayer, encouragement, friendship and practical support. For her, the work is a reminder that none of us serves alone. We are all part of something much bigger than ourselves.",
    ],
    pullQuote: "God's Word matters, and people should be able to hear it in a language that speaks to their hearts.",
    prayerPoints: [
      "Pray that God would renew Vonjitiana's joy and strength in serving Him and keep her faithful through seasons of uncertainty or difficulty.",
      "Pray for the translation teams she serves, for wisdom, unity, perseverance and a deep love for His Word, and for the people who will one day receive these Scriptures in their own languages.",
      "Pray for wisdom as she balances consulting, mentoring, teaching and other ministry responsibilities, and that God would provide the resources and ministry partners she needs.",
    ],
  },
  {
    id: "razafinjatoniry",
    slug: "serge-olivia-razafinjatoniary",
    status: "published",
    name: "Serge & Olivia Razafinjatoniary",
    place: "Cape Town, South Africa",
    roles: "Bible Translation Consultancy & Mission Mobilisation – Southern Africa",
    intro:
      "Serge and Olivia Razafinjatoniary are a husband-and-wife missionary team from Madagascar. Based in Cape Town, they serve across several countries in Southern Africa, supporting Bible translation and inviting others to join God's mission.",
    bio: [
      "Their journey into ministry began long before they met, as God called each of them individually and prepared them for a shared life of service.",
      "Serge received his call to ministry in his early twenties, but he was not ready to say yes. He had a well-planned future and a career that was beginning to take off. For about eight years he resisted, even telling the Lord that perhaps he could respond at 65 or 70 because he was \"busy\" at the time. Eventually, Serge surrendered to God's call.",
      "Olivia's journey began much earlier. She gave her life to the Lord at the age of nine, and by fourteen she knew God was calling her to the mission field. She became involved in evangelism in her church and later discovered Bible translation, developing a deep love for the work and the difference it makes in communities, all before she had met Serge.",
      "God eventually brought their journeys together. In the early years of their marriage they continued working in the corporate world, until the Lord gradually convinced them to leave that life behind and join Him in His mission. In 2004 they returned to study to prepare for ministry, and in 2007 Olivia was assigned to the field. Today she serves as a translation consultant, continuing the work she first fell in love with.",
      "Their understanding of mission reaches beyond those serving on the field. They believe the command to go, make disciples and teach others is given to every believer. Whether on the front lines or in what might be called the \"back office\", everyone has a part to play. They describe three ways to take part: Pray. Give. Go.",
      "They encourage believers to pray for those serving on the front lines, for the communities being served, and for missionaries like themselves. They call believers to give sacrificially, both towards the work on the ground and towards the personal support that keeps missionaries serving. And they encourage believers to consider going themselves, where that is what the Lord is calling them to do.",
      "For Serge and Olivia, ministry is a shared mission. God could have chosen someone else, yet in His wisdom He has chosen each believer to be part of His work at such a time as this. Their prayer is that more people will recognise their place in that mission and respond to God's invitation to pray, give and go.",
    ],
    pullQuote: "They describe three ways to take part: Pray. Give. Go.",
    prayerPoints: [
      "Pray for Olivia as she serves as a translation consultant, for wisdom and accuracy as she checks Scripture with translation teams.",
      "Pray for Serge and Olivia as they serve communities across several countries in Southern Africa.",
      "Pray that more believers would recognise their place in God's mission and respond to His invitation to pray, give and go.",
      "Pray for faithful partners to stand with Serge and Olivia in prayer and personal support.",
    ],
  },
  {
    id: "muchesia",
    slug: "onesmas-mary-muchesia",
    status: "published",
    name: "Onesmas & Mary Muchesia",
    place: "South Sudan",
    roles: "Translation Consultant & Language Programs Management",
    intro:
      "Onesmas and Mary Muchesia serve in South Sudan, where they contribute in different but complementary ways to the work among language communities.",
    bio: [
      "Mary serves as a consultant for the SSG project, which currently has five consultants. Her background in translation and linguistics has equipped her for this role. She holds a Master of Arts in Translation and Linguistics Studies from Africa International University (AIU).",
      "Onesmas serves in Language Programs Management (LPM), coordinating the Language Programs department and working closely with the language groups engaged in South Sudan. He helps teams design, develop and implement their projects, supporting language programmes as they move from ideas into action. He holds a Postgraduate Diploma in Professional Management and an MBA in Finance, both from the University of Leicester in the United Kingdom.",
      "Together, Mary and Onesmas bring different areas of expertise to the same mission. Mary's training in translation and linguistics complements Onesmas' experience in management and finance, allowing each to contribute through the gifts and skills God has entrusted to them.",
      "Their service is a picture of how missionary work can involve different roles working towards one purpose. Through Mary's consulting work and Onesmas' coordination of language programmes, the couple walks alongside language groups in South Sudan, strengthening the projects that make God's Word accessible and contributing to the wider work of Bible translation and language development.",
    ],
    prayerPoints: [
      "Pray for Mary as she serves as a consultant on the SSG project, for wisdom and accuracy in checking Scripture with translation teams.",
      "Pray for Onesmas as he coordinates the Language Programs department and helps teams move their projects from ideas into action.",
      "Pray for the language communities of South Sudan, that God's Word would take root among them.",
      "Pray for Onesmas and Mary as they serve together, that God would continue to use their different gifts for one purpose.",
    ],
  },
  {
    id: "marara",
    slug: "martin-chun-marara",
    status: "published",
    name: "Martin & Chun Marara",
    place: "Yaoundé, Cameroon",
    roles: "Christian Education – Rain Forest International School",
    intro:
      "Martin and Chun Marara and their daughter Serenity serve in Christian education in Yaoundé, Cameroon. Commissioned through Wycliffe Africa and serving under SIL Cameroon, they teach and care for the children of missionary families so that their parents can stay in Bible translation work.",
    bio: [
      "Martin teaches at Rain Forest International School (RFIS), a Christian secondary school started by SIL so that missionary families could remain in Bible translation work while their children received a sound education. Today RFIS also serves Cameroonian and international students. Martin teaches English and literature, mentors teenage boys and serves in youth ministry. Chun serves at Greenhouse, SIL Cameroon's school for younger children, where she works in the library and administration.",
      "Martin is a Kenyan teacher whose career has taken him to Kenya, Addis Ababa, Mogadishu, Hargeisa and finally Yaoundé. During years spent in places where he taught well but worshipped quietly, God turned his attention to the classroom as a place not only for grades but for sharing the Good News. He began praying for a place where he could raise his family and share his faith openly, trusting God to answer.",
      "What started as a job hunt became a calling. God opened a door at RFIS, and Martin left paid work to come as a volunteer. He and Chun served for two years before being commissioned as missionaries through Wycliffe Africa, and in that season God blessed them with Serenity. Looking back, they see that He was shaping not only their ministry but their understanding of faithful obedience.",
      "Martin has come to see the classroom itself as a mission field. Many of his students are missionary kids, and when they are well taught, their parents can stay committed to Bible translation and other long-term work. Others are Cameroonian students, some from non-Christian families, who encounter Christ through everyday lessons, conversations and relationships. Some of his most meaningful moments come when students ask about Jesus and His love for the world. Martin has also translated Lessons from Luke into Swahili, and the family joins fellow missionaries in outreach to children in their neighbourhood.",
      "The picture in Jeremiah 17 shapes how they serve: a tree planted by the water, not spared the heat, but still bearing fruit because its roots reach the stream. They hold to a simple conviction. Take care of the roots, and the fruit will take care of itself. Their roots are fed by God's Word, by prayer, and by a community of colleagues, neighbours and partners who stand with them.",
      "Looking back, they see more than they could have planned. God answered the prayer of those quiet years, turned a job hunt into a calling, sustained them through two years of volunteer service and brought them into commissioned ministry. He gave them their daughter, provided in lean seasons and taught them the secret of being content in every situation.",
      "You can support the Mararas through Wycliffe Africa using Missionary ID 202133 (Marara). To receive Echoes of God's Love, their family newsletter, write to martin_marara@wycliffeafrica.org.",
    ],
    pullQuote: "Take care of the roots, and the fruit will take care of itself.",
    prayerPoints: [
      "Pray for wisdom, strength and integrity for Martin in teaching and mentorship, and for hearts that keep pointing students to Christ.",
      "Pray for joy, balance and focus for the family as they serve, study and care for one another.",
      "Pray for Serenity's health and growth, and that she would come to know and love Jesus for herself.",
      "Pray for progress in French, so they can build deeper relationships in their Cameroonian community.",
      "Pray that RFIS students would encounter Christ and grow in faith and character, especially those from non-Christian homes.",
      "Pray that Lessons from Luke would reach and bless Swahili-speaking readers.",
      "Pray for faithful partners to join the Mararas in prayer and giving, so they can serve with focus for the long term.",
    ],
  },
  {
    id: "warachi",
    slug: "grace-anthony-warachi",
    status: "published",
    name: "Grace & Anthony Warachi",
    place: "Kenya",
    roles: "Consultant in Training – Bible Translation",
    intro:
      "Grace Warachi serves as a Consultant in Training in Bible translation ministry. She and her husband, Anthony Warachi Njuguna, were commissioned together in January 2017.",
    bio: [
      "Grace's journey into missions began at a commissioning service. Around 2003 she attended the commissioning of Bishop Adoyo at CITAM Karen. Towards the end of the service, an invitation was given to anyone who desired to serve God in missions. Grace responded to the altar call, and prayers were made over her life.",
      "That moment became a turning point. A year later, in September 2004, she enrolled at Nairobi Evangelical Graduate School of Theology, now Africa International University (AIU), to prepare for ministry.",
      "Bible school also taught her to trust God for provision. Grace needed about Ksh 300,000 to clear her tuition fees. She wrote to two scholarship organisations in the United Kingdom, but neither replied positively. Around the same time, Christians for Leaders in Africa (CLA), a partner of her school, was supporting students, with final-year students given first priority. One day Grace was invited to meet a CLA representative in the school cafeteria, and after the interview she waited to hear back.",
      "Then two emails arrived within minutes of each other. The first told her she had received USD 2,000, and the second confirmed another USD 3,000. For Grace, this was more than financial provision. It ended her struggle with tuition funding, allowed her to graduate in 2009, and remains a reminder of God's faithfulness as He leads her into His work. Tukutendereza Yesu!",
      "Today, as a Consultant in Training, Grace prepares consultant checking notes as part of the pre-planning for consultant checks with different language groups. She also attends workshops that build her capacity and develop her growth as a consultant.",
      "What keeps Grace going is seeing lives transformed when language communities receive God's Word in their heart language. She is especially excited whenever a portion of Scripture or a complete translation is dedicated to a community. Where some people cannot read or write, audio-visual Scripture resources open another way to access God's Word, and they are valuable for evangelism too. This has made Grace a passionate advocate for orality.",
      "As she grows in her role, Grace longs to see God open more doors for her to serve in Bible translation, and to see many more people come to know the Gospel through God's Word in their heart language.",
    ],
    prayerPoints: [
      "Pray that God would continue opening doors for Grace to serve in Bible translation, and that many would come to know the Gospel through God's Word in their heart language.",
      "Pray that God would bless and grow Grace and Anthony's family business, which has been the main source of funding for the SQW.",
      "Pray for comfort and healing for Grace and her family as they grieve the loss of their parents and youngest brother over the past four years.",
    ],
  },
];

async function api(path, { method = "GET", body, ok404 = false } = {}) {
  const response = await fetch(`${DIRECTUS_URL}${path}`, {
    method,
    signal: AbortSignal.timeout(20_000),
    headers: {
      ...(adminToken ? { Authorization: `Bearer ${adminToken}` } : {}),
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (ok404 && (response.status === 404 || response.status === 403)) return null;
  if (!response.ok) {
    throw new Error(`${method} ${path} → ${response.status}: ${(await response.text()).slice(0, 500)}`);
  }
  if (response.status === 204) return null;
  return (await response.json()).data;
}

async function updateMissionary({ id, bio, prayerPoints, pullQuote, ...record }) {
  const fields = { ...record, bio: bio.join("\n\n"), prayerPoints: prayerPoints.join("\n") };
  if (pullQuote) {
    // The dossier sets the pull-quote apart as a sentence already in the bio, so catch drift here.
    if (!fields.bio.includes(pullQuote)) throw new Error(`pullQuote for '${id}' is not in its bio`);
    fields.pullQuote = pullQuote;
  }
  const existing = await api(`/items/missionaries/${id}`, { ok404: true });
  if (!existing) throw new Error(`missionary '${id}' does not exist; expected a skeleton record to fill in`);
  await api(`/items/missionaries/${id}`, { method: "PATCH", body: fields });
  console.log(`✓ updated missionary '${id}'`);
}

async function main() {
  if (!adminToken) {
    const auth = await api("/auth/login", { method: "POST", body: { email: ADMIN_EMAIL, password: ADMIN_PASSWORD, mode: "json" } });
    adminToken = auth.access_token;
  }
  console.log("✓ authenticated");

  for (const missionary of MISSIONARIES) {
    await updateMissionary(missionary);
  }
}

main().catch((error) => {
  console.error(error.message, error.cause ?? "");
  process.exit(1);
});
