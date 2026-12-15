export interface ObjectiveItem {
  numeral: string;
  code: string;
  title: string;
  tag: string;
  description: string;
}

export interface ProgrammeComponent {
  title: string;
  description: string;
}

export interface ProgrammeItem {
  slug: string;
  code: string;
  shortTitle: string;
  fullTitle: string;
  goalLabel: string;
  goalAcronym: string;
  accent: 'emerald' | 'saffron' | 'teal';
  summary: string;
  overview: string;
  closingNote: string;
  image: string;
  components: ProgrammeComponent[];
}

export interface Trustee {
  name: string;
  credentials: string;
  role: string;
  photo: string;
  highlights: string[];
  bio: string[];
}

export interface TeamMember {
  name: string;
  credentials: string;
  role: string;
  photo?: string;
  focus: string;
  highlights: string[];
  bio: string[];
}

export interface NewsArticle {
  slug: string;
  category: string;
  date: string;
  location: string;
  title: string;
  excerpt: string;
  images: string[];
  paragraphs: string[];
  highlights?: string[];
  quote?: string;
}

export const BRAND = {
  name: 'JAGATI Foundation',
  fullName: 'Joint Action For Growth And Transformative Initiatives',
  tagline: 'Sustainable Pathways for Inclusive Development',
  logoUrl:
    'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop/QGny2MqzHCqlDWew/whatsapp-image-2026-08-26-at-10.52.55-W9sYkQLPyjaQ24Ol.jpeg',
  qrCodeUrl:
    'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=806,fit=crop/QGny2MqzHCqlDWew/scan-pay-jGCXFnlpQ3oAIG7s.jpg',
  website: 'https://www.jagatifoundation.org',
  email: 'contact@jagatifoundation.org',
  phone: '+91 7008756629',
  whatsappUrl: 'https://wa.me/7008756629',
  address: [
    'JAGATI Foundation',
    'G/L-36, First Floor, Near Prabhujee E.M. School',
    'V.S.S. Nagar, Bhubaneswar - 751007',
    'Odisha, INDIA',
  ],
  coordinatesLabel: '20°18\'14.5"N 85°50\'50.5"E // V.S.S. NAGAR, BHUBANESWAR',
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=20.304028,85.847361',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=20.304028,85.847361',
  mapEmbedUrl:
    'https://www.google.com/maps?q=20.304028,85.847361&hl=en&z=16&output=embed',
  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/jagati-foundation-b12b1b3b2/',
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/profile.php?id=61568861583779',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/contact.jagatifoundation/',
    },
    {
      label: 'X (Twitter)',
      href: 'https://x.com/Jagati_2026',
    },
  ],
  statutory: [
    'Public Charitable Trust',
    'Income Tax 12A / 12AB Certified',
    '80G Tax Exemption Eligible',
    'NITI Aayog NGO Darpan ID',
  ],
};

export const HERO_SLIDES = [
  {
    id: '01',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/QGny2MqzHCqlDWew/dsc03292---copy-x7DTWeBsjT3xEzyw.JPG',
    location: 'Rural Odisha // Grassroots Communities',
    caption: 'Empowering Tribal & Rural Futures Through Community Ownership',
  },
  {
    id: '02',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/QGny2MqzHCqlDWew/dsc05618-JillIeUNvIfeD0Da.JPG',
    location: 'Field Engagement // Participatory Action',
    caption: 'Strengthening Local Institutions, Collectives & Village Governance',
  },
  {
    id: '03',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/QGny2MqzHCqlDWew/dsc03335-OC5vnUp8KzHjizXF.JPG',
    location: 'Collective Livelihoods // Inclusive Growth',
    caption: 'Bridging Policy, Scientific Knowledge & Grassroots Practice',
  },
  {
    id: '04',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/QGny2MqzHCqlDWew/ginger-harvesting-MBuxk25yN0DL2oZI.jpg',
    location: 'Agroecology & Value Chains // Sustainable Farms',
    caption: 'Climate-Resilient Agriculture, Indigenous Crops & Farm Enterprises',
  },
  {
    id: '05',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/QGny2MqzHCqlDWew/whatsapp-image-2026-04-16-at-10.49.06-5zSCCe5HqkKKk9Ss.jpeg',
    location: 'Koraput District // Nutrition & Education',
    caption: 'Kitchen Gardens, Dietary Diversity & Early Childhood Learning',
  },
  {
    id: '06',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/QGny2MqzHCqlDWew/dsc_0787-kPluec0jjgW5AKtf.JPG',
    location: 'Resilient Ecosystems // J-100 Initiative',
    caption: 'Co-Creating Pathways Where People & Ecosystems Thrive Together',
  },
];

export const HOME_INTRO = {
  paragraphs: [
    'Joint Action For Growth And Transformative Initiatives (JAGATI) Foundation is a visionary and action-oriented public charitable trust dedicated to fostering inclusive, equitable, and sustainable development in India, particularly among tribal, rural, and marginalized communities. The name JAGATI reflects a holistic worldview where governance, social systems, and transformative impact converge to create meaningful and long-lasting change.',
    'The Foundation’s work is rooted in evidence-based practice, community-led action, and collaborative partnerships across sectors. Established with deep experience in rural development, livelihoods, policy advocacy, natural resource governance, and knowledge management, JAGATI bridges the gap between policy, practice, and people by building resilient systems that strengthen livelihoods, social institutions, ecological balance, and governance capacities at the grassroots.',
    'JAGATI Foundation believes that sustainable and equitable development requires the integration of social justice, scientific knowledge, community ownership, and ethical governance. Through strategic engagement with government agencies, civil society, academic institutions, private sector partners, and local communities, JAGATI co-creates alternative pathways where people and ecosystems thrive together.',
  ],
};

export const OBJECTIVES: ObjectiveItem[] = [
  {
    numeral: 'I',
    code: 'OBJ-01',
    title: 'Poverty Alleviation, Livelihoods & Economic Empowerment',
    tag: 'LIVELIHOODS',
    description:
      'To alleviate poverty and promote sustainable and diversified livelihoods for rural, tribal, urban poor, and marginalized communities through agriculture, livestock, forest-based livelihoods, skill development, entrepreneurship, producer collectives, and access to markets, ensuring inclusive and equitable socio-economic development.',
  },
  {
    numeral: 'II',
    code: 'OBJ-02',
    title: 'Natural Resources, Environment, Climate Resilience & Science',
    tag: 'CLIMATE & NRM',
    description:
      'To promote environmental protection, climate change adaptation, biodiversity conservation, and sustainable management of land, water, forests, and natural resources, including soil, groundwater, watershed, and hazard mitigation, and to apply scientific research and field-based knowledge for social welfare, disaster risk reduction, and sustainable development, without any commercial exploitation.',
  },
  {
    numeral: 'III',
    code: 'OBJ-03',
    title: 'Food, Health, Nutrition, Water, Sanitation & Habitat',
    tag: 'NUTRITION & WASH',
    description:
      'To improve food and nutrition security, public health, mental well-being, safe drinking water, sanitation, hygiene, housing, and habitat conditions, particularly for women, children, elderly persons, persons with disabilities, and vulnerable communities.',
  },
  {
    numeral: 'IV',
    code: 'OBJ-04',
    title: 'Tribal Development, Gender Equity, Child Rights & Social Inclusion',
    tag: 'EQUITY & INCLUSION',
    description:
      'To promote the development and empowerment of tribal communities, women, children, youth, persons with disabilities, and other marginalized groups by strengthening their livelihoods, education, health, leadership, and protection of their rights, culture, and dignity.',
  },
  {
    numeral: 'V',
    code: 'OBJ-05',
    title: 'Education, Capacity Building, Research & Innovation',
    tag: 'KNOWLEDGE',
    description:
      'To undertake education, training, research, action research, documentation, and capacity-building programmes, and to promote appropriate technologies and digital inclusion for strengthening livelihoods, governance, and community empowerment.',
  },
  {
    numeral: 'VI',
    code: 'OBJ-06',
    title: 'Community Institutions, Rights, Governance & Disaster Response',
    tag: 'GOVERNANCE',
    description:
      'To strengthen community-based institutions, promote legal awareness, access to justice, social protection, and participatory governance, and to undertake disaster preparedness, relief, rehabilitation, and recovery for affected communities.',
  },
  {
    numeral: 'VII',
    code: 'OBJ-07',
    title: 'Partnerships, Public Policy & Charitable Activities',
    tag: 'CONVERGENCE',
    description:
      'To collaborate with government, civil society, academic, and other institutions; undertake policy research and engagement, publications, and knowledge dissemination; mobilize resources; and carry out all lawful charitable activities for advancing social welfare, sustainability, and inclusive development, without profit motive.',
  },
];

export const WHO_WE_ARE = {
  overview: [
    'JAGATI Foundation is a non-profit organization dedicated to advancing inclusive and sustainable development among rural, tribal, and marginalized communities. The Foundation works to strengthen livelihoods, natural resource management, and community institutions through participatory and evidence-based approaches.',
    'Its core work focuses on promoting climate-resilient agriculture, including millets and agroecological practices, along with livelihood diversification through farm and non-farm activities. JAGATI supports the development of community-based enterprises, producer groups, and women-led Self-Help Groups (SHGs) to enhance income and economic security.',
    'The Foundation actively works on natural resource management, including land, water, and forest governance, helping communities adopt sustainable practices and improve resilience to climate change. It also facilitates access to government schemes, rights, and entitlements, particularly for vulnerable groups such as tribal communities and women.',
    'JAGATI Foundation integrates food, nutrition, and health interventions by promoting nutrition-sensitive agriculture, community awareness, and linkages with public health systems. In addition, it undertakes research, monitoring, and knowledge documentation to support evidence-based planning and policy advocacy.',
    'Aligned with Environment, Social, and Governance (ESG) principles, the Foundation collaborates with government agencies, academic institutions, and CSR partners to design and implement impactful development programmes. Through its holistic and community-driven approach, JAGATI Foundation aims to build resilient livelihoods, empowered communities, and sustainable ecosystems for long-term social transformation.',
  ],
  vision: {
    statement:
      'To create a just, inclusive, and sustainable society where marginalized communities realize their full potential through empowered institutions, resilient livelihoods, and equitable access to resources and opportunities.',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=551,fit=crop/QGny2MqzHCqlDWew/dsc03093-phaxcdxsTGKxawaN.JPG',
  },
  mission: {
    points: [
      'Empowering communities with knowledge, leadership, and institutional capacities;',
      'Strengthening sustainable livelihood opportunities;',
      'Promoting environment-friendly and climate-resilient practices;',
      'Facilitating evidence-based policy and multi-stakeholder collaborations.',
    ],
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=663,fit=crop/QGny2MqzHCqlDWew/dsc04803-EGTjQRD6LUA2RmzK.JPG',
  },
  coreValues: [
    {
      index: '01',
      title: 'Community at the Centre',
      description:
        'Communities are not passive beneficiaries—they lead planning, implementation, ownership, and accountability.',
    },
    {
      index: '02',
      title: 'Good Governance System',
      description:
        'Ethical, transparent, and participatory institutional frameworks across grassroots collectives and foundation operations.',
    },
    {
      index: '03',
      title: 'Innovation',
      description:
        'Combining indigenous ecological wisdom with appropriate technologies, GIS, and green enterprise models.',
    },
    {
      index: '04',
      title: 'Evidence-Based Action',
      description:
        'Interventions grounded in baseline diagnostics, action research, field data, and continuous impact learning.',
    },
    {
      index: '05',
      title: 'Effective Collaboration',
      description:
        'Converging efforts with government systems, CSOs, academia, and ESG-aligned CSR partners for scalable impact.',
    },
    {
      index: '06',
      title: 'Long-Term Impact',
      description:
        'Designing durable systems where ecological balance and household prosperity reinforce each other across generations.',
    },
  ],
  coreValuesImage:
    'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/QGny2MqzHCqlDWew/dsc08624-sxkRwXP79eViI7Ig.JPG',
  approach: {
    paragraphs: [
      'At JAGATI Foundation, our approach is rooted in the belief that sustainable development must be people-centered, evidence-driven, and environmentally responsible. We work closely with rural, tribal, and marginalized communities to co-create solutions that are locally relevant, inclusive, and sustainable over the long term.',
      'We adopt a community-led and participatory approach, where communities are not just beneficiaries but active partners in planning, implementation, and monitoring. By strengthening local institutions such as Self-Help Groups, producer collectives, and village-level organizations, we ensure ownership, accountability, and continuity of development initiatives.',
      'Our interventions are guided by research, data, and field-based learning, integrating knowledge from disciplines such as natural resource management, geosciences, and social development. This enables us to design context-specific models that address complex challenges like climate change, livelihood insecurity, and social exclusion.',
      'JAGATI Foundation emphasizes convergence and collaboration, working with government agencies, civil society, academic institutions, and CSR partners to scale impact and enhance resource efficiency. We also align our programmes with ESG principles and national development priorities, ensuring that our work contributes to broader social, environmental, and governance outcomes.',
      'Through innovation, partnership, and a commitment to equity, JAGATI strives to build resilient communities and sustainable ecosystems for a better future.',
    ],
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/QGny2MqzHCqlDWew/dsc01241-WveHUwuPeV9lx0jt.JPG',
  },
};

export const TRUSTEES: Trustee[] = [
  {
    name: 'Dr. Bijaya Kumar Nayak',
    credentials: 'PGDDM, M.Phil., Ph.D.',
    role: 'Founder-Cum-Managing Trustee',
    photo:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=860,fit=crop/QGny2MqzHCqlDWew/bijaya-kumar-nayak-photo-BAEnmaQUs9zBgtUC.jpg',
    highlights: [
      '15+ Years in Rural Development, Sustainable Livelihoods & Agroecology',
      'Ph.D. (NCDS, Utkal University); M.Phil. in Tribal Studies; ICSSR & OKP (Netherlands) Fellow',
      'Worked across MoTA, DST, UNDEF, IDRC, NABARD & OPELIP (IFAD)',
    ],
    bio: [
      'Dr. Bijaya Kumar Nayak is a distinguished development professional, researcher, and practitioner with over fifteen years of experience in rural development, sustainable livelihoods, and agroecology. His work focuses on strengthening community institutions, promoting climate-resilient agriculture, and improving the socio-economic conditions of tribal and marginalized communities across India. Through his research and field engagement, he has consistently worked to bridge the gap between knowledge, policy, and grassroots development practice. Dr. Nayak holds a Ph.D. in Development Studies from the Nabakrushna Choudhury Centre for Development Studies (NCDS), Utkal University, and an M.Phil. in Tribal Studies from Berhampur University. He also holds Master’s degrees in Rural Development and Public Administration, along with a Post-Graduate Diploma in Development Management. In recognition of his academic excellence, he was awarded the prestigious ICSSR Fellowship and the Orange Knowledge Programme (OKP) Fellowship of the Government of the Netherlands.',
      'Over the years, Dr. Nayak has worked with several national and international institutions and development initiatives, including programmes supported by the Ministry of Tribal Affairs (MoTA), Department of Science and Technology (DST), United Nations Democracy Fund (UNDEF), International Development Research Centre (IDRC), and NABARD. He earlier served in the Odisha PVTG Empowerment and Livelihoods Improvement Programme (OPELIP) under the Government of Odisha, supported by the International Fund for Agricultural Development (IFAD). Dr. Nayak has coordinated and contributed to multiple national and international projects focusing on small millets, agro-biodiversity, nutrition-sensitive agriculture, community health, and women’s institutions. His work has extended across several states including Odisha, Jharkhand, Assam, Andhra Pradesh, Chhattisgarh, and Madhya Pradesh, benefiting thousands of rural households.',
      'A prolific scholar, he has authored several research papers, policy briefs, and knowledge publications on millet-based farming systems, agroecology, and tribal livelihoods. His participation in global learning platforms, including a Netherlands Fellowship-supported programme on Climate Change Adaptation in Food Security and Natural Resource Management at Makerere University, Uganda, has further enriched his perspective on sustainable development.',
    ],
  },
  {
    name: 'Prof. Ajit Kumar Hota',
    credentials: 'PhD (Ag.)',
    role: 'Trustee Member',
    photo:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=501,fit=crop/QGny2MqzHCqlDWew/download-bS12ZcxSTq3CEN3u.png',
    highlights: [
      '~40 Years in Agricultural Research & Extension (OUAT)',
      'Former Professor, Senior Pathologist & Officer-in-Charge, Centre for Pulses Research',
      'Extensive Tribal Sub Plan & KBK Districts Field Leadership',
    ],
    bio: [
      'Prof. Ajit Kumar Hota, an eminent agricultural scientist and development professional, has made significant contributions to agricultural research, extension, and sustainable farming in India. With a distinguished career spanning nearly four decades, he served the Odisha University of Agriculture and Technology (OUAT) in several key scientific and leadership roles, ultimately retiring as Professor and Senior Pathologist and later serving as Officer-in-Charge of the Centre for Pulses Research. Dr. Hota specializes in plant disease management, particularly in solanaceous vegetables such as brinjal and chilli, as well as in rice, pulses, and millets. Through his research and extension work, he has contributed to improving crop productivity, disease management practices, and resilient agricultural systems, especially in regions dependent on smallholder farming.',
      'Throughout his professional journey, Dr. Hota has worked extensively in research, extension, and capacity building, bridging the gap between agricultural science and farmers’ needs in the undivided KBK districts. His work included frontline demonstrations, farmer training, and participation in Tribal Sub Plan programmes, helping to introduce improved crop management practices and strengthen food security among rural and tribal communities. His dedication to agricultural innovation and farmer-oriented research has earned him respect within academic, research, and farming communities. Dr. Hota’s work reflects a deep commitment to strengthening sustainable agriculture and supporting the livelihoods of rural farmers through scientific knowledge and practical field applications. Even after retirement, he continues to inspire younger researchers and development practitioners through his vast experience and commitment to advancing agriculture for the benefit of society.',
    ],
  },
  {
    name: 'Dr. Pabitra Kumar Panda',
    credentials: 'MBBS, MD (Dermatology, Venereology & Leprosy)',
    role: 'Trustee Member',
    photo:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=477,fit=crop/QGny2MqzHCqlDWew/whatsapp-image-2026-01-05-at-22.12.52-VrL0M8PZ1Mg1J8g4.jpeg',
    highlights: [
      '12+ Years in Clinical Medicine & Public Health Service',
      'Dermatologist, Government of Odisha; Former Tata Steel Rural Dev. Society',
      'Founder of Dr Pabitra Panda Skin Clinic & IADVL Member',
    ],
    bio: [
      'Dr. Pabitra Kumar Panda is a distinguished dermatologist and Trustee Member of the Trust, with over 12 years of experience in clinical medicine and public health service. Throughout his career, he has worked across diverse healthcare settings ranging from rural community health initiatives to leading corporate medical institutions, reflecting his strong commitment to equitable healthcare delivery. Dr. Panda has been associated with organizations such as Tata Steel Rural Development Society, the Labour Welfare Organisation, and Tata Steel Hospital, where he contributed significantly to patient care and community health programs. He currently serves as a Dermatologist under the Government of Odisha, continuing his dedication to public healthcare services.',
      'As the Founder of Dr Pabitra Panda Skin Clinic, Dr. Panda has been instrumental in providing specialized dermatological care, while also actively organizing free medical camps and awareness programs focused on skin and venereal diseases, particularly for underserved populations. A member of the Indian Association of Dermatologists, Venereologists and Leprologists, Dr. Panda has presented several research papers at regional and national conferences, contributing to the advancement of dermatological knowledge and practice. With a deep sense of social responsibility and a vision for inclusive healthcare, Dr. Panda remains committed to improving access to quality medical services and supporting initiatives that promote community well-being and sustainable health development.',
    ],
  },
  {
    name: 'Dr. Chita Ranjan Dash',
    credentials: 'PhD (Economics), LL.B',
    role: 'Trustee Member',
    photo:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=855,fit=crop/QGny2MqzHCqlDWew/chit-sir-Rz2rSZtU4fah7iQy.jpg',
    highlights: [
      '27+ Years Research & Teaching; Senior Research Officer at NCDS, Bhubaneswar',
      '39+ Externally Funded Projects, 34+ Research Articles & Multiple Books',
      'Coordinator, Special Programme for Promotion of Millets (Odisha Millets Mission)',
    ],
    bio: [
      'Dr. Chita Ranjan Dash is a distinguished economist, researcher, and development practitioner with extensive experience in social science research, rural development, and policy analysis in India. He served as a Senior Research Officer at the Nabakrushna Choudhury Centre for Development Studies (NCDS), Bhubaneswar, where he has been actively engaged in research, policy advocacy, and capacity building for over two decades. With more than 27 years of research and teaching experience, Dr. Dash has made significant contributions to the understanding of tribal development, forest governance, rural livelihoods, and socio-economic transformation. Dr. Dash began his academic journey with a Master’s degree in Economics from Berhampur University, later earning an LL.B from Utkal University and a Ph.D. in Economics from Utkal University. His interdisciplinary academic training enables him to examine development issues through both economic and legal perspectives.',
      'Over the years, Dr. Dash has been involved in numerous research projects funded by national and international agencies, contributing to policy-relevant studies on agriculture, tribal livelihoods, labour, gender issues, and forest management. He has participated in over 39 externally funded projects and 18 internal research studies, addressing critical development challenges across Odisha and India. A prolific scholar, Dr. Dash has authored and co-authored more than 34 research articles in reputed journals and edited volumes, and contributed to several influential books on rural development, forestry, migration, and cooperative development. His research works such as Forest Resources and Its Management in India, Dairying and Rural Development, and Joint Forest Management and Sustainable Livelihood reflect his deep engagement with issues of natural resource governance and community development. Dr. Dash has also played an active role in academic forums and knowledge networks, delivering lectures and training sessions on forest rights, labour issues, research methodology, and sustainable development for institutions including the Gopabandhu Academy of Administration, universities, and research organizations.',
      'In addition to research, Dr. Dash has contributed to policy dialogue and institutional capacity building. He served as Coordinator of the Special Programme for Promotion of Millets in Tribal Areas under the Odisha Millets Mission, supporting evidence-based policy interventions to strengthen food security and sustainable agriculture among tribal communities. Through his extensive research, policy engagement, and academic leadership, Dr. Chita Ranjan Dash has significantly contributed to advancing knowledge and action on tribal development, forest governance, gender equity, and sustainable livelihoods.',
    ],
  },
  {
    name: 'Dr. Duttanjali Rout',
    credentials: 'M.Sc., M.Tech., Ph.D. (IIT Kharagpur)',
    role: 'Trustee Member & Head - HR',
    photo:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=843,fit=crop/QGny2MqzHCqlDWew/_dsc2344-EmQq8PRhqVVVHjst.jpg',
    highlights: [
      'Ph.D. in Geology & M.Tech. in Exploration Geosciences from IIT Kharagpur',
      'Geoscientist researching earth system processes & mineral/natural resource systems',
      'Published in international journals & presented at AGU Fall Meeting (USA)',
    ],
    bio: [
      'Dr. Duttanjali Rout is a geoscientist and academic with expertise in geology, earth system processes, and geochemical research. She holds a Doctorate in Geology from the Indian Institute of Technology (IIT) Kharagpur, where her research focused on crustal fluid processes and the geological evolution of giant quartz reef systems in the Bundelkhand Craton of India. Her work contributes to understanding mineral-forming processes, fluid dynamics in the Earth’s crust, and the geological factors influencing resource formation. Dr. Rout completed her M.Tech. in Exploration Geosciences from IIT Kharagpur and M.Sc. in Geology from Utkal University. Her academic journey reflects consistent excellence in earth science research and analytical studies, including advanced investigations using fluid inclusion microthermometry, Raman spectroscopy, and geochemical modelling.',
      'Dr. Rout has published research papers in reputed international journals and presented her work at major scientific forums, including the American Geophysical Union (AGU) Fall Meeting in the United States and international conferences on fluid inclusion studies. Her academic engagement reflects a strong commitment to research, knowledge dissemination, and scientific learning. With her interdisciplinary understanding of geological processes, natural resources, and earth systems, Dr. Rout continues to contribute to scientific research and academic development in the field of geosciences and sustainable societal development.',
    ],
  },
  {
    name: 'Mr. Goutam Kumar Mohanty',
    credentials: 'PGDDM, M.Phil.',
    role: 'Trustee Member',
    photo:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=962,fit=crop/QGny2MqzHCqlDWew/whatsapp-image-2026-01-05-at-21.23.09-BNgioDkrFFZGquHC.jpeg',
    highlights: [
      '20+ Years in Social & Rural Development, Financial Inclusion & M&E',
      'State Lead Consultant (CSR); Former OPELIP (IFAD), OTELP Plus & NERLP (World Bank)',
      'M.A. Economics (Univ. of Hyderabad), M.Phil. (Berhampur Univ.), PGDDM (Tata-Dhan Academy)',
    ],
    bio: [
      'Mr. Goutam Kumar Mohanty is an experienced development professional with over two decades of engagement in social and rural development, specializing in livelihoods promotion, financial inclusion, community institution building, and programme monitoring and evaluation. His work has consistently focused on empowering marginalized and tribal communities through participatory development approaches and sustainable livelihood initiatives. He currently serves as a State Lead Consultant in CSR in Odisha. Earlier to this, he served as State Level Programme Officer (Community Institutions & Rural Finance) and In-Charge Monitoring & Evaluation Officer for the Odisha PVTG Empowerment and Livelihoods Improvement Programme (OPELIP) under the ST & SC Development Department, Government of Odisha, supported by the International Fund for Agricultural Development (IFAD).',
      'In his institutional leadership roles, Mr. Mohanty led initiatives on monitoring and evaluation, financial inclusion, SHG promotion, and partnership building with government departments, NGOs, and development agencies. Earlier, he served in key positions with the Odisha Tribal Empowerment and Livelihoods Programme (OTELP/OTELP Plus) and the North East Rural Livelihoods Project (NERLP), a World Bank-supported initiative, providing technical guidance on microfinance, community institutions, and livelihood development across multiple states, and also worked with the DHAN Foundation.',
      'Mr. Mohanty holds a Master’s degree in Economics from the University of Hyderabad, an M.Phil. in Tribal Studies from Berhampur University, and a Post Graduate Diploma in Development Management from Tata-Dhan Academy. He is currently pursuing doctoral research in Economics at Utkal University, continuing to contribute to strengthening inclusive institutions and sustainable development initiatives.',
    ],
  },
  {
    name: 'Ms. Subhashree Paital',
    credentials: 'MSW, PGDCA',
    role: 'Trustee Member',
    photo:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=951,fit=crop/QGny2MqzHCqlDWew/whatsapp-image-2026-01-05-at-12.38.12-tpZxHNnTxVblI70k.jpeg',
    highlights: [
      '12+ Years in Community Development, Gender & PVTG Livelihoods',
      'Project Associate (Shree Anna Abhiyan) at NCDS, Bhubaneswar; Former OPELIP Manager',
      'Former UNFPA/SOVA & Jhpiego (Johns Hopkins Affiliate) Public Health Practitioner',
    ],
    bio: [
      'Ms. Subhashree Paital is a dedicated development professional with over 12 years of experience in community development, programme management, and social welfare initiatives. With a strong commitment to improving the lives of vulnerable communities, she has worked extensively on livelihood promotion, gender sensitization, health and nutrition, child protection, and community empowerment across different regions of Odisha. Currently, Subhashree Paital serves as a Project Associate at the Nabakrushna Choudhury Centre for Development Studies (NCDS), Bhubaneswar, where she contributes to the Shree Anna Abhiyan, a special programme focused on the promotion of millets and sustainable agriculture in Odisha.',
      'Earlier, she worked as a Project Manager under the Odisha PVTG Empowerment and Livelihoods Improvement Programme (OPELIP) implemented by the ST & SC Development Department, Government of Odisha—facilitating participatory village development planning, coordinating programme staff, strengthening community institutions, and promoting livelihood opportunities among Particularly Vulnerable Tribal Groups (PVTGs). Subhashree has also contributed to gender and child rights initiatives with SOVA on a UNFPA-supported programme in Dhenkanal district, worked as a Community Counselor with Jhpiego (affiliated with Johns Hopkins University) on family planning and maternal health across Odisha, and began her career as a Social Worker with ASRA.',
      'Academically, Subhashree holds a Master of Social Work (MSW) from BJB Autonomous College, Bhubaneswar, along with a Post Graduate Diploma in Computer Applications (PGDCA). Her professional strengths include programme planning, community mobilization, gender mainstreaming, team building, capacity development, and participatory monitoring systems.',
    ],
  },
];

export const TEAM: TeamMember[] = [
  {
    name: 'Dr. Bijaya Kumar Nayak',
    credentials: 'PGDDM, M.Phil., Ph.D.',
    role: 'Founder & Executive Director',
    photo:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=860,fit=crop/QGny2MqzHCqlDWew/bijaya-kumar-nayak-photo-BAEnmaQUs9zBgtUC.jpg',
    focus: 'Institutional Strategy, Governance & Policy Convergence',
    highlights: [
      'Founder-Cum-Managing Trustee & Executive Director of JAGATI Foundation',
      '15+ years across MoTA, DST, UNDEF, IDRC, NABARD & OPELIP (IFAD)',
      'ICSSR & Orange Knowledge Programme (Netherlands) Fellow; Ph.D. (NCDS, Utkal Univ.)',
    ],
    bio: [
      'Dr. Bijaya Kumar Nayak leads JAGATI Foundation as Founder-Cum-Managing Trustee and Executive Director, guiding strategy across livelihoods, climate-resilient villages (J-100), natural resource governance, and evidence-based policy engagement across India.',
      'He has coordinated national and international projects on small millets, agro-biodiversity, nutrition-sensitive agriculture, community health, and women’s collectives across Odisha, Jharkhand, Assam, Andhra Pradesh, Chhattisgarh, and Madhya Pradesh.',
    ],
  },
  {
    name: 'Dr. Duttanjali Rout',
    credentials: 'M.Sc., M.Tech., Ph.D. (IIT Kharagpur)',
    role: 'Head - HR',
    photo:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=843,fit=crop/QGny2MqzHCqlDWew/_dsc2344-EmQq8PRhqVVVHjst.jpg',
    focus: 'Organizational Development, Geosciences & Capacity Systems',
    highlights: [
      'Doctorate in Geology & M.Tech. in Exploration Geosciences (IIT Kharagpur)',
      'Published geoscientist & American Geophysical Union (AGU) Fall Meeting presenter',
      'Leads Human Resources, Institutional Systems & Research Mentorship',
    ],
    bio: [
      'Dr. Duttanjali Rout heads Human Resources and institutional capacity systems at JAGATI Foundation while contributing geoscience and earth-system expertise to research, fellowship mentorship, and natural resource programmes.',
      'Holding an M.Tech. and Ph.D. from IIT Kharagpur alongside an M.Sc. in Geology from Utkal University, she brings analytical rigour and international research experience to JAGATI’s multidisciplinary team.',
    ],
  },
  {
    name: 'Mr. M Subrat Achary',
    credentials: 'M.Phil.',
    role: 'Consultant (IT & GIS)',
    focus: 'Geospatial Mapping, Geo-Based Planning & Digital Platforms',
    highlights: [
      'Leads GIS & geospatial planning for J-EDRI & J-CRI programmes',
      'Designs participatory land, water, watershed & hazard mapping tools',
      'Supports digital inclusion & Evidence Observatory data systems',
    ],
    bio: [
      'Mr. M Subrat Achary (M.Phil.) serves as Consultant (IT & GIS) at JAGATI Foundation, bridging geospatial science and digital technology with grassroots rural planning.',
      'His work supports JAGATI’s Environment & Disaster Resilience (J-EDRI) and Climate Resilience (J-CRI) initiatives—applying spatial mapping to land, soil, groundwater, watershed management, and community risk assessment alongside digital knowledge platforms.',
    ],
  },
  {
    name: 'Mr. Kondalu Sarathi',
    credentials: 'M.A., M.Phil.',
    role: 'Lead - Researcher',
    focus: 'Action Research, Impact Assessments & Evidence Observatory',
    highlights: [
      'Leads baseline studies, impact evaluations & participatory action research',
      'Coordinates JACK Fellowship & community knowledge documentation',
      'Builds policy briefs & case studies under J-RKPEI',
    ],
    bio: [
      'Mr. Kondalu Sarathi (M.A., M.Phil.) serves as Lead - Researcher at JAGATI Foundation, anchoring the Foundation’s commitment to evidence-based development practice.',
      'Under JAGATI’s Research, Knowledge & Policy Engagement Initiatives (J-RKPEI), he oversees baseline diagnostics, impact assessments, participatory community research, and documentation of best practices across tribal and rural intervention blocks.',
    ],
  },
  {
    name: 'Mr. Ajaya Kumar Nayak',
    credentials: 'B.A.',
    role: 'Programme Associate',
    focus: 'Field Programme Delivery & Community Institutions',
    highlights: [
      'Supports grassroots execution across farm & non-farm livelihood initiatives',
      'Facilitates Self-Help Groups (SHGs), producer groups & farmer outreach',
      'Coordinates community training and multi-block field logistics',
    ],
    bio: [
      'Mr. Ajaya Kumar Nayak (B.A.) serves as Programme Associate at JAGATI Foundation, supporting day-to-day field operations and community mobilization across rural intervention areas.',
      'He works closely with farmers, women’s collectives, and local institutions to facilitate livelihood trainings, kitchen garden and mushroom enterprise outreach, and community participation.',
    ],
  },
  {
    name: 'Mr. Suku Sisa',
    credentials: 'B.A.',
    role: 'Block Integrator',
    focus: 'Grassroots Implementation & Project Coordination (Jalaput / Koraput)',
    highlights: [
      'Block Integrator & Project Coordinator for Jalaput, Nandapur Block (Koraput)',
      'Led nutrition-sensitive kitchen garden & Anganwadi education drives',
      'Connects tribal households directly with JAGATI health & livelihood programmes',
    ],
    bio: [
      'Mr. Suku Sisa (B.A.) serves as Block Integrator and Project Coordinator at Jalaput Gram Panchayat in Nandapur Block, Koraput district, anchoring JAGATI Foundation’s direct grassroots engagement.',
      'He actively leads community awareness sessions with parents, children, and Anganwadi workers—spearheading kitchen garden seed distribution for household nutrition security alongside early childhood study material initiatives.',
    ],
  },
];

export const PROGRAMMES: ProgrammeItem[] = [
  {
    slug: 'j-ledi',
    code: 'J-LEDI',
    shortTitle: 'Livelihoods & Economic Development',
    fullTitle: 'JAGATI-Livelihoods & Economic Development Initiatives',
    goalLabel: 'Sustainable and Resilient Livelihood Communities',
    goalAcronym: 'SRLC',
    accent: 'emerald',
    summary:
      'Integrated, community-led farm, forest, livestock, value-chain, and rural enterprise ecosystems for economic self-reliance.',
    overview:
      'JAGATI-Livelihoods & Economic Development Initiatives (J-LEDI) is envisioned as an integrated and community-led approach to strengthening sustainable livelihoods, economic resilience and self-reliance among rural, tribal and marginalized communities. Recognizing that livelihoods are closely linked with natural resources, agriculture, skills, institutions, markets and entrepreneurship, J-LEDI promotes diversified and sustainable livelihood opportunities through climate-resilient agriculture, Non-Timber Forest Products (NTFPs), livestock, value addition, producer institutions and rural enterprises. The initiative focuses on strengthening farmers, women, youth and community institutions by improving their access to skills, technology, finance, markets and development opportunities. By combining traditional knowledge, local resources, innovation and enterprise development, J-LEDI aims to create Sustainable and Resilient Livelihood Communities (SRLC) where households and community institutions are empowered to build dignified, economically secure and environmentally sustainable futures.',
    closingNote:
      'Together, these initiatives position J-LEDI as a comprehensive platform for promoting sustainable livelihoods, economic empowerment, entrepreneurship and community resilience, ensuring that rural and tribal communities are not merely beneficiaries of development but active participants and leaders in shaping their own economic futures.',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/QGny2MqzHCqlDWew/ginger-harvesting-MBuxk25yN0DL2oZI.jpg',
    components: [
      {
        title: 'Community Institutions & Rural Enterprise',
        description:
          'Focuses on strengthening community-based economic institutions, including Farmer Producer Organizations (FPOs), Self-Help Groups (SHGs), producer groups and cooperatives. Promotes collective production, aggregation, value addition, enterprise management and market engagement to improve bargaining power and long-term sustainability.',
      },
      {
        title: 'Indigenous Livelihoods & Knowledge',
        description:
          'Recognizes and promotes traditional livelihood practices, skills and knowledge of tribal and indigenous communities—supporting documentation, revival and strengthening of locally appropriate farming systems, forest-based livelihoods, crafts, traditional foods and natural resource practices.',
      },
      {
        title: 'Financial Inclusion & Community Enterprise',
        description:
          'Works to improve access to financial services, savings, credit, insurance and appropriate livelihood investments while strengthening financial literacy and institutional capacities to manage collective resources and enterprises.',
      },
      {
        title: 'Livestock & Integrated Farming',
        description:
          'Promotes diversified livelihood systems by integrating agriculture, livestock, poultry, fisheries and locally appropriate activities—supporting local breeds, animal health awareness, fodder development and integrated farm resource management.',
      },
      {
        title: 'Climate-Resilient Agriculture & Agroecology',
        description:
          'Supports the cultivation of millets, pulses, indigenous crops, horticulture and locally suitable crops while encouraging agroecological practices, soil health management, water conservation and reduced dependence on external inputs.',
      },
      {
        title: 'Skills & Entrepreneurship',
        description:
          'Enhances livelihood opportunities for rural and tribal youth through skill development, mentoring and enterprise promotion linked with agriculture, natural resources, services, digital technologies and green enterprises.',
      },
      {
        title: 'Value Addition & Market Linkages Initiative',
        description:
          'Supports rural producers and enterprises to move beyond primary production through processing, product development, packaging, branding, quality improvement and direct market connections across the full value chain.',
      },
      {
        title: 'Sustainable Migration & Rural Employment',
        description:
          'Addresses livelihood insecurity and distress migration by strengthening local employment, enterprise development, producer institutions and access to government programmes while supporting informed household livelihood decisions.',
      },
      {
        title: "Women's Economic Empowerment",
        description:
          "Promotes women's financial independence, entrepreneurship and leadership through SHGs and producer collectives, skill development, financial literacy, value addition and green enterprises—enhancing women's control over economic resources.",
      },
    ],
  },
  {
    slug: 'j-cri',
    code: 'J-CRI',
    shortTitle: 'Climate Resilience Initiatives',
    fullTitle: 'JAGATI-Climate Resilience Initiatives',
    goalLabel: 'Climate-Resilient Rural Villages',
    goalAcronym: 'CRRV',
    accent: 'teal',
    summary:
      'Holistic climate-resilient villages, landscape restoration, indigenous biodiversity, and the J-100 & JACK Fellowship programmes.',
    overview:
      'JAGATI-Climate Resilience Initiatives (J-CRI) is envisioned as an integrated, community-led approach to strengthening sustainable livelihoods and climate resilience among tribal and rural communities. Recognizing that agriculture, livestock, nutrition, natural resources and climate adaptation are deeply interconnected, the initiative brings these areas together within a holistic climate-resilient livelihood system. J-CRI promotes climate-resilient farming through millets, pulses, indigenous crops and horticulture; strengthens livestock-based livelihoods; supports kitchen and nutrition gardens; and encourages soil and water conservation, agroforestry and the sustainable management of non-timber forest products (NTFPs). By combining traditional knowledge, biodiversity, sustainable natural-resource management and modern scientific approaches, J-CRI aims to develop Climate-Resilient Rural Villages (CRRV) where communities play a central role in planning and implementing solutions for long-term resilience.',
    closingNote:
      'Through J-100 learning villages, the JACK Fellowship, and women-led climate leadership, J-CRI transforms local ecological wisdom and scientific GIS insights into enduring village-level climate resilience.',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/QGny2MqzHCqlDWew/dsc_0787-kPluec0jjgW5AKtf.JPG',
    components: [
      {
        title: 'Landscape Restoration',
        description:
          'Promotes ecological restoration of degraded forests, farmlands, watersheds and community landscapes through participatory, nature-based approaches integrating soil and water conservation, agroforestry and biodiversity restoration.',
      },
      {
        title: 'Indigenous Biodiversity',
        description:
          'Engages tribal communities, women and youth in protecting native seeds, traditional crops, medicinal plants, wild foods, forests and local ecosystems while documenting traditional ecological knowledge.',
      },
      {
        title: 'Green Enterprise & Bioeconomy',
        description:
          'Promotes community-owned enterprises based on millets, NTFPs, indigenous foods, honey, bamboo and medicinal plants—supporting value addition, processing, branding and dignified green market linkages.',
      },
      {
        title: 'Community Geo-Climate Resilience',
        description:
          'Integrates geoscience, GIS, climate information and community knowledge for participatory mapping of land, soil, groundwater, forests, biodiversity and climate risks.',
      },
      {
        title: 'Women Climate Leaders',
        description:
          'Builds a strong network of grassroots women leaders through SHGs and producer groups driving climate-resilient agriculture, seed conservation, water management, green enterprises and disaster preparedness.',
      },
      {
        title: 'Climate Innovation Lab',
        description:
          'Nurtures rural and tribal youth to innovate across sustainable agriculture, water management, GIS, biodiversity, renewable energy, waste management and disaster preparedness.',
      },
      {
        title: 'JAGATI-100 Climate-Resilient Villages Initiative (J-100)',
        description:
          'Aims to develop and demonstrate an integrated model of community-led climate resilience across 100 selected rural and tribal learning villages—combining resilient farming, water security, nutrition, biodiversity and disaster preparedness.',
      },
      {
        title: 'JAGATI Adivasi Climate Knowledge Fellowship (JACK Fellowship)',
        description:
          'Engages young researchers, students and community knowledge holders in documenting indigenous responses to climate and environmental change across traditional agriculture, food systems, forests and water.',
      },
    ],
  },
  {
    slug: 'j-fnhi',
    code: 'J-FNHI',
    shortTitle: 'Food, Nutrition & Health',
    fullTitle: 'JAGATI-Food, Nutrition & Health Initiatives',
    goalLabel: 'Healthy, Nutrition-Secure and Resilient Communities',
    goalAcronym: 'HNSRC',
    accent: 'saffron',
    summary:
      'Nutrition-sensitive agriculture, kitchen gardens, maternal & child health, indigenous food systems, and household WASH.',
    overview:
      'JAGATI Food, Nutrition & Health Initiatives (J-FNHI) is envisioned as an integrated, community-led approach to improving food and nutrition security, health and well-being among rural, tribal and marginalized communities. Recognizing the close relationship between agriculture, food, nutrition, health, sanitation and environmental conditions, J-FNHI promotes locally appropriate and sustainable solutions for healthier communities. The initiative focuses on nutrition-sensitive agriculture, kitchen gardens, maternal and child nutrition, healthy food practices, WASH and environmental health, while strengthening community awareness and local institutions to develop Healthy, Nutrition-Secure and Resilient Communities (HNSRC).',
    closingNote:
      'Together, these initiatives position J-FNHI as a comprehensive platform for strengthening food and nutrition security, maternal and child well-being, healthy food practices, WASH and community health, with a special focus on rural, tribal and marginalized communities.',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=433,fit=crop/QGny2MqzHCqlDWew/whatsapp-image-2026-04-16-at-10.49.05-1-agMfjOipvkWoTUqz.jpeg',
    components: [
      {
        title: 'Traditional Food & Nutrition Knowledge',
        description:
          'Promotes the recognition, documentation and revival of locally available traditional foods, indigenous crops and community knowledge related to balanced, culturally appropriate diets.',
      },
      {
        title: 'Nutrition-Sensitive Agriculture & Kitchen Garden',
        description:
          'Supports household and community-level kitchen and nutrition gardens producing diverse vegetables, fruits, pulses and nutritious crops for year-round dietary diversity.',
      },
      {
        title: 'Maternal & Child Nutrition',
        description:
          'Improves awareness and practices related to maternal, infant and young child nutrition through healthy diets, feeding practices and family-community support systems.',
      },
      {
        title: 'Community-Based Nutrition',
        description:
          'Conducts food demonstrations, participatory learning and community action with women’s groups and Anganwadi networks to embed sustainable household nutrition models.',
      },
      {
        title: 'WASH & Environmental Health',
        description:
          'Promotes safe drinking water, personal hygiene, sanitation and healthy living environments at household and community levels to reduce environmental health risks.',
      },
    ],
  },
  {
    slug: 'j-wei',
    code: 'J-WEI',
    shortTitle: 'Women Empowerment Initiatives',
    fullTitle: 'JAGATI-Women Empowerment Initiatives',
    goalLabel: 'Empowered, Inclusive and Gender-Responsive Communities',
    goalAcronym: 'EIGRC',
    accent: 'saffron',
    summary:
      'Strengthening women-led SHGs and federations, grassroots governance leadership, financial inclusion, and gender equity.',
    overview:
      'JAGATI Women Empowerment Initiatives (J-WEI) is envisioned as an integrated and community-led approach to promoting gender equity, social inclusion, economic empowerment and leadership among women, youth and marginalized communities. Recognizing that sustainable development requires equal opportunities, participation and decision-making, J-WEI focuses on strengthening women’s institutions, promoting rights awareness, improving financial inclusion and supporting access to social protection and development entitlements. Through collective action, capacity building and institutional strengthening, J-WEI aims to build Empowered, Inclusive and Gender-Responsive Communities (EIGRC).',
    closingNote:
      'Together, these initiatives position J-WEI as a comprehensive platform for advancing gender equity, women’s empowerment, social inclusion, financial security, rights awareness and grassroots leadership.',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/QGny2MqzHCqlDWew/dsc05618-JillIeUNvIfeD0Da.JPG',
    components: [
      {
        title: 'Promotion & Strengthening of Collectives',
        description:
          'Strengthens Self-Help Groups (SHGs), federations and women-led community institutions through capacity building, institutional management and collective livelihood action.',
      },
      {
        title: 'Leadership & Governance',
        description:
          'Builds women’s leadership, confidence and decision-making capacities across households, producer groups, village institutions and local governance platforms.',
      },
      {
        title: 'Financial Inclusion & Entitlements',
        description:
          'Improves access to savings, credit, insurance, financial literacy, government programmes and social protection entitlements to reduce household vulnerability.',
      },
      {
        title: 'Gender Equity & Rights Awareness',
        description:
          'Engages women, men, youth and community institutions in addressing gender discrimination, unequal participation and social barriers through sensitization and dialogue.',
      },
      {
        title: 'Social Inclusion & Equity',
        description:
          'Strengthens participation of marginalized and vulnerable groups in development processes, ensuring equitable access to information, institutions and public services.',
      },
    ],
  },
  {
    slug: 'j-rigi',
    code: 'J-RIGI',
    shortTitle: 'Rights, Institutions & Governance',
    fullTitle: 'JAGATI-Rights, Institutions & Governance Initiatives',
    goalLabel: 'Empowered Communities and Responsive Local Institutions',
    goalAcronym: 'ECRL',
    accent: 'emerald',
    summary:
      'Participatory village planning, Forest Rights Act (FRA) awareness, PRI capacity building, government convergence, and social accountability.',
    overview:
      'JAGATI-Rights, Institutions & Governance Initiatives (J-RIGI) is envisioned as an integrated, rights-based and community-led approach to strengthening democratic participation, accountable institutions and access to legal and development entitlements among rural, tribal and marginalized communities. Recognizing that sustainable development depends on informed citizens, responsive institutions and effective local governance, J-RIGI promotes participatory planning, awareness of rights, secure access to land and natural resources, convergence with government programmes and capacity building of local institutions.',
    closingNote:
      'Together, these initiatives position J-RIGI as a comprehensive platform for advancing community rights, participatory planning, institutional strengthening, access to entitlements and accountable local governance.',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/QGny2MqzHCqlDWew/dsc03335-OC5vnUp8KzHjizXF.JPG',
    components: [
      {
        title: 'Participatory Village Development Planning',
        description:
          'Facilitates community-led planning enabling women, youth, tribal communities and marginalized groups to map local needs, resources and village development priorities.',
      },
      {
        title: 'Forest & Land Rights',
        description:
          'Supports awareness, capacity building and community processes around forest and land rights, including implementation of the Forest Rights Act (FRA) for tribal and forest-dependent communities.',
      },
      {
        title: 'Government Convergence & Entitlements',
        description:
          'Links households and community institutions with relevant government schemes, social protection programmes and public services through coordinated departmental convergence.',
      },
      {
        title: 'Capacity Building & Local Governance',
        description:
          'Strengthens Panchayati Raj Institutions (PRIs) and local governance structures in participatory decision-making, inclusive planning, transparency and decentralized development.',
      },
      {
        title: 'Citizenship, Rights & Legal Awareness',
        description:
          'Builds awareness among rural and marginalized communities regarding constitutional, legal and social rights to improve access to justice and public systems.',
      },
      {
        title: 'Inclusive Governance & Social Accountability',
        description:
          'Encourages citizens and community institutions to monitor development priorities and engage constructively with service providers for responsive governance.',
      },
    ],
  },
  {
    slug: 'j-edri',
    code: 'J-EDRI',
    shortTitle: 'Environment & Disaster Resilience',
    fullTitle: 'JAGATI-Environment & Disaster Resilience Initiatives',
    goalLabel: 'Resilient Landscapes and Disaster-Prepared Communities',
    goalAcronym: 'RLDP',
    accent: 'teal',
    summary:
      'Geosciences, GIS hazard mapping, watershed & groundwater planning, sustainable mining restoration, and community disaster readiness.',
    overview:
      'JAGATI-Environment & Disaster Resilience Initiatives (J-EDRI) is envisioned as an integrated, science-based and community-centred approach to strengthening environmental sustainability, natural resource management and disaster resilience. Recognizing the close relationship between geology, land, water, ecosystems, climate and human livelihoods, J-EDRI promotes the application of geosciences, spatial information and local knowledge in development planning—focusing on groundwater and soil management, disaster risk reduction, geo-based planning, responsible mining and ecological restoration.',
    closingNote:
      'Together, these initiatives position J-EDRI as a comprehensive platform for integrating environmental sustainability, geospatial science, climate adaptation and disaster resilience into community development.',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/QGny2MqzHCqlDWew/dsc01241-WveHUwuPeV9lx0jt.JPG',
    components: [
      {
        title: 'Geo-Based Rural Development Planning',
        description:
          'Applies geological, geographical and geospatial (GIS) data alongside indigenous knowledge for participatory land, water, soil and infrastructure planning.',
      },
      {
        title: 'Disaster Risk Reduction & Climate Adaptation',
        description:
          'Strengthens vulnerable communities to assess hazards, prepare early response plans and adopt climate adaptation strategies that protect lives and livelihoods.',
      },
      {
        title: 'Sustainable Mining & Land Restoration',
        description:
          'Addresses environmental and social impacts of extractive activities by promoting land reclamation, ecological restoration, water management and sustainable livelihoods in mining-affected areas.',
      },
      {
        title: 'Community Environmental Monitoring',
        description:
          'Equips communities to track local changes in water resources, soil health, forests, biodiversity and land degradation using scientific tools and participatory observation.',
      },
      {
        title: 'Climate & Environmental Risk Mapping',
        description:
          'Uses GIS and participatory risk assessment to map hazards, water scarcity, land degradation and vulnerable settlements for evidence-based preparedness.',
      },
      {
        title: 'Nature-Based Solutions & Ecosystem Resilience',
        description:
          'Restores ecosystems through watershed treatment, agroforestry, soil and water conservation and community-led biodiversity protection.',
      },
      {
        title: 'Environmental Education & Earth Awareness',
        description:
          'Engages students, youth and communities in learning about geology, natural resources, biodiversity and climate sustainability through field-based education.',
      },
    ],
  },
  {
    slug: 'j-rkpei',
    code: 'J-RKPEI',
    shortTitle: 'Research, Knowledge & Policy',
    fullTitle: 'JAGATI-Research, Knowledge & Policy Engagement Initiatives',
    goalLabel: 'Evidence, Knowledge and Policy Pathways for Inclusive Development',
    goalAcronym: 'EKPP',
    accent: 'emerald',
    summary:
      'Baseline & impact studies, participatory action research, the Evidence Observatory, policy briefs, and multi-stakeholder dialogues.',
    overview:
      'JAGATI-Research, Knowledge & Policy Engagement Initiatives (J-RKPEI) is envisioned as an integrated platform for generating evidence, strengthening knowledge systems and promoting informed policy and development practice. Recognizing that effective and sustainable development requires reliable evidence, community knowledge and continuous learning, J-RKPEI undertakes baseline studies, action research, impact assessments, documentation and knowledge-sharing initiatives across JAGATI’s thematic areas while fostering dialogue among communities, researchers, government institutions and civil society.',
    closingNote:
      'Together, these initiatives position J-RKPEI as a comprehensive platform connecting grassroots experiences with wider institutional learning and evidence-based policy decision-making.',
    image:
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/QGny2MqzHCqlDWew/dsc08624-sxkRwXP79eViI7Ig.JPG',
    components: [
      {
        title: 'Baseline, Impact & Action Research',
        description:
          'Undertakes baseline diagnostics, impact evaluations, participatory assessments and action research across livelihoods, climate, nutrition, gender and governance.',
      },
      {
        title: 'Community Knowledge & Participatory Research',
        description:
          'Recognizes rural and tribal communities as active knowledge partners—co-producing ethically grounded research rooted in traditional knowledge and lived realities.',
      },
      {
        title: 'Knowledge Platform & Learning',
        description:
          'Builds accessible learning repositories, digital platforms and thematic exchanges connecting communities, development practitioners and researchers.',
      },
      {
        title: 'Best Practices & Innovation Documentation',
        description:
          'Documents successful grassroots practices, community innovations and lessons through case studies, reports and multimedia storytelling for wider replication.',
      },
      {
        title: 'Development Data & Evidence Observatory',
        description:
          'Compiles, analyses and communicates longitudinal development data and programme outcomes across JAGATI’s thematic focus areas.',
      },
      {
        title: 'Stakeholder Dialogue & Consultation',
        description:
          'Convenes consultations, workshops and roundtables uniting communities, government agencies, academia and CSOs to co-design collaborative solutions.',
      },
      {
        title: 'Policy Research & Engagement',
        description:
          'Produces policy briefs and analytical papers connecting field-level evidence with institutional decision-making for more inclusive public policies.',
      },
      {
        title: 'Publications & Knowledge Dissemination',
        description:
          'Publishes and disseminates research reports, working papers, training manuals and books accessible to communities, policymakers and practitioners.',
      },
    ],
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'nutrition-education-koraput',
    category: 'FIELD DISPATCH',
    date: 'April 15, 2026',
    location: 'Jalaput GP, Nandapur Block, Koraput, Odisha',
    title: 'JAGATI Foundation Promotes Nutrition and Education in Koraput',
    excerpt:
      'Kitchen garden seed distribution, nutrition awareness sessions with parents and Anganwadi workers, and early-learning slates distributed to children in Jalaput Gram Panchayat.',
    images: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=433,fit=crop/QGny2MqzHCqlDWew/whatsapp-image-2026-04-16-at-10.49.05-1-agMfjOipvkWoTUqz.jpeg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=414,fit=crop/QGny2MqzHCqlDWew/whatsapp-image-2026-04-16-at-10.49.03-1-N1sEWqjz0gkYq0Pj.jpeg',
    ],
    paragraphs: [
      'Koraput, April 15: In a commendable initiative aimed at improving community health and child education, JAGATI Foundation organized a kitchen garden seed distribution and awareness programme at Jalaput Gram Panchayat under Nandapur Block of Koraput district on Tuesday.',
      'The programme focused on promoting nutrition-sensitive agriculture and healthy food consumption among rural households. Kitchen garden seeds were distributed to the parents of children attending the local Anganwadi centre, encouraging them to grow fresh vegetables at home to enhance dietary diversity and nutritional intake. An awareness session on healthy and nutritious food habits was conducted as part of the programme.',
      'Speaking on the occasion, Mr. Suku Sisa, Project Coordinator, Jalaput, emphasized the importance of balanced diets, particularly for children and women. He motivated parents to incorporate locally available, nutritious foods into daily meals and highlighted the role of kitchen gardens in ensuring year-round access to fresh produce.',
      'Local residents appreciated the initiative, stating that such programmes not only improve nutritional awareness but also contribute to the overall development of children. Anganwadi workers expressed gratitude to the Foundation for supporting both health and education interventions at the grassroots level.',
      'Mr. Sisa also interacted with Anganwadi children, encouraging them to develop healthy eating habits from an early age. In addition to the nutrition initiative, JAGATI Foundation also distributed slates and study materials to the children attending the Anganwadi centre to support early childhood education and create a conducive learning environment.',
      'The programme is part of JAGATI Foundation’s broader commitment to strengthening community health, nutrition, and livelihoods through sustainable and participatory approaches.',
    ],
    highlights: [
      'Kitchen garden seed kits distributed to Anganwadi parents',
      'Slates and early-learning study materials provided to children',
      'Nutrition-sensitive dietary awareness led by Mr. Suku Sisa',
    ],
  },
  {
    slug: 'mushroom-cultivation-gajapati',
    category: 'LIVELIHOODS FIELDWORK',
    date: 'December 2026',
    location: 'Gangapur Village, Gumma Block, Gajapati, Odisha',
    title: 'Promoting Mushroom Cultivation for Sustainable Livelihoods in Gangapur Village',
    excerpt:
      'Farmers’ interaction and technical planning in Gumma Block to launch low-investment mushroom cultivation, spawn supply, training, and local market linkages.',
    images: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=623,fit=crop/QGny2MqzHCqlDWew/whatsapp-image-2026-12-06-at-20.08.30-XEwe2HjALaAk4Dm3.jpeg',
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=648,fit=crop/QGny2MqzHCqlDWew/whatsapp-image-2026-12-06-at-20.05.32-7gdk0ozqFsqJUnzh.jpeg',
    ],
    paragraphs: [
      'JAGATI Foundation organised an interaction meeting with farmers at Gangapur village under Kujasingh Gram Panchayat, Gumma Block, Gajapati district, Odisha, to explore opportunities for promoting mushroom cultivation as a supplementary livelihood and an affordable source of nutritious food for rural households.',
      'During the interaction, the Foundation’s representatives discussed the nutritional, economic and livelihood benefits of mushroom cultivation and encouraged farmers to take up this activity at the household level. The discussion highlighted the potential of mushroom production not only for meeting family consumption needs and improving household nutrition but also for generating additional income through the local sale of surplus produce.',
      'As part of this initiative, JAGATI Foundation is creating opportunities for interested farmers by facilitating the supply of mushroom spawn (seeds), along with practical training and capacity-building support covering preparation of growing materials, cultivation techniques, hygiene, crop management, harvesting, post-harvest handling and marketing.',
      'The interaction also provided an opportunity to understand farmers’ interests, concerns and readiness to adopt mushroom cultivation. The Foundation aims to provide continued guidance and facilitate market linkages so that participating households can gradually develop mushroom production into a viable supplementary livelihood activity.',
      'Through this initiative, JAGATI Foundation seeks to promote nutrition-sensitive livelihoods, household-level food security, women’s and farmers’ economic participation, and diversified income opportunities.',
    ],
    highlights: [
      'Low-investment household livelihood model for smallholder farmers',
      'End-to-end training from spawn supply to post-harvest marketing',
      'Dual impact on household nutrition and supplementary income',
    ],
  },
  {
    slug: 'ready-to-drive-inclusive-development',
    category: 'INSTITUTIONAL MILESTONE',
    date: '2026',
    location: 'Pan-India Operations // Bhubaneswar HQ',
    title: 'JAGATI Foundation is Ready to Drive Inclusive Development Across India',
    excerpt:
      'Completion of all essential statutory registrations—NITI Aayog NGO Darpan Unique ID, PAN, Official Bank Account, and Income Tax 12A & 80G certifications—opening doors for CSR and institutional grants.',
    images: [
      'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/QGny2MqzHCqlDWew/dsc03292---copy-x7DTWeBsjT3xEzyw.JPG',
    ],
    paragraphs: [
      'JAGATI Foundation is pleased to announce that it has successfully completed all essential statutory registrations required to undertake charitable and development activities across India. The Foundation has obtained its NGO Darpan Unique ID from NITI Aayog, Permanent Account Number (PAN), official Bank Account, and Income Tax registrations under Sections 12A and 80G, making it fully compliant to receive grants, donations, CSR contributions, and philanthropic support from individuals, corporate organizations, government agencies, and national and international funding institutions.',
      'Established with the vision of "Sustainable Pathways for Inclusive Development," JAGATI Foundation works towards empowering marginalized communities through sustainable livelihoods, tribal development, natural resource management, agriculture, nutrition, education, health, climate resilience, women’s empowerment, youth development, research, and institutional strengthening.',
      'The Foundation now invites Government Departments, Corporate Social Responsibility (CSR) partners, national and international funding agencies, development organizations, philanthropic foundations, academic institutions, and civil society organizations to collaborate in designing and implementing innovative, evidence-based, and community-led development programmes across India.',
      'The Foundation welcomes opportunities for project implementation, technical assistance, research, monitoring and evaluation, capacity building, policy support, and collaborative development initiatives.',
    ],
    highlights: [
      'NITI Aayog NGO Darpan Unique ID verified',
      'Income Tax 12A / 12AB & 80G tax-exemption status active',
      'Ready for CSR, Government, and Institutional Grant Partnerships',
    ],
    quote: 'Together, we can transform lives and create a more equitable and sustainable future.',
  },
];

export const WORK_WITH_US = {
  intro:
    'JAGATI Foundation invites donors, funding agencies, government institutions, and corporate CSR partners to collaborate in advancing inclusive and sustainable development. With a strong grassroots presence and expertise in livelihoods, climate resilience, natural resource management, and community institution building, the Foundation is committed to delivering measurable and lasting impact among rural and marginalized communities.',
  image:
    'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=692,fit=crop/QGny2MqzHCqlDWew/dsc03335-OC5vnUp8KzHjizXF.JPG',
  tracks: [
    {
      id: 'partnership',
      code: 'TRACK-01',
      title: 'Institutional & CSR Partnership',
      subtitle: 'CSOs, NGOs, Government Agencies & Corporate CSR Partners',
      description:
        'JAGATI Foundation invites Civil Society Organizations (CSOs), Non-Governmental Organizations (NGOs), Government agencies, and Corporate CSR partners to collaborate in advancing inclusive and sustainable development. With strong grassroots engagement and expertise in livelihoods, climate resilience, natural resource management, and community institution building, the Foundation offers a credible platform for impactful partnerships. We seek to co-create innovative, scalable, and evidence-based interventions aligned with ESG principles and national development priorities.',
      deliverables: [
        'ESG-aligned CSR project design & implementation',
        'Government scheme convergence & technical assistance',
        'Baseline surveys, M&E, and impact documentation',
        'Joint resource mobilization & knowledge exchange',
      ],
    },
    {
      id: 'volunteer',
      code: 'TRACK-02',
      title: 'Volunteer Programme',
      subtitle: 'Dedicated Individuals Driving Grassroots Change',
      description:
        'JAGATI Foundation invites dedicated volunteers to join hands in advancing inclusive and sustainable development. We welcome individuals who are passionate about social change to contribute their time, skills, and ideas across areas such as community outreach, education, livelihoods, environment, research, and capacity building. Volunteering with JAGATI offers a meaningful opportunity to work closely with rural and marginalized communities, gain grassroots experience, and be part of impactful initiatives that create lasting change.',
      deliverables: [
        'Community outreach & awareness drives',
        'Early childhood education & nutrition workshops',
        'Environmental conservation & climate literacy',
        'Documentation, storytelling & field support',
      ],
    },
    {
      id: 'internship',
      code: 'TRACK-03',
      title: 'Academic & Field Internship',
      subtitle: 'University Students, Researchers & Young Professionals',
      description:
        'JAGATI Foundation invites students and young professionals from universities, colleges, and academic institutions to undertake internships and gain meaningful field and research experience in the development sector. Our internship programme offers opportunities to work on diverse themes such as sustainable livelihoods, climate resilience, natural resource management, gender, governance, and community development. Interns engage in fieldwork, research, documentation, and programme implementation, bridging academic learning with real-world practice.',
      deliverables: [
        'Guided grassroots fieldwork in Odisha districts',
        'Action research, GIS & participatory data analysis',
        'Case study & policy brief co-authoring',
        'Mentorship from senior scientists & practitioners',
      ],
    },
  ],
};

export const DONATE_DATA = {
  headline: 'Your Contribution Can Transform Lives.',
  subheadline:
    'As a registered charitable trust with 12AB and 80G certification under the Income Tax Act, eligible donations qualify for tax benefits as per applicable Indian laws.',
  paragraphs: [
    'At JAGATI Foundation, we believe that sustainable change begins with collective action. Every contribution—big or small—helps us empower rural, tribal, and marginalized communities through sustainable livelihoods, education, nutrition, healthcare, climate resilience, natural resource management, women’s empowerment, youth development, and research-driven development initiatives.',
    'Your generous support enables us to reach the most underserved communities, strengthen local institutions, promote sustainable agriculture, improve food and nutrition security, protect the environment, and create opportunities for people to lead dignified and self-reliant lives.',
    'We are committed to ensuring that every donation is utilized responsibly, transparently, and effectively to maximize social impact. Whether you are an individual donor, corporate organization, CSR partner, philanthropic foundation, or development agency, your partnership creates lasting change.',
  ],
  causes: [
    'Empower rural and tribal communities through sustainable livelihoods.',
    'Promote education, nutrition, health, and child development.',
    "Strengthen women's leadership and economic empowerment.",
    'Conserve natural resources and build climate-resilient communities.',
    'Support research, innovation, and community-led development.',
    'Respond to humanitarian needs during disasters and emergencies.',
  ],
  quote: 'Every contribution plants the seed of hope and creates lasting impact.',
};
