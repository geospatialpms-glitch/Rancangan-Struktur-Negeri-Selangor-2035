/* Local bilingual content. Malay is the authoritative source; English is an explanatory translation. */
(function(){
'use strict';
const en=new URLSearchParams(location.search).get('lang')==='en';
document.documentElement.lang=en?'en':'ms';
const chapterEN=[
['Introduction','Introduction','Definitions, functions, legal framework, study area and preparation process of the Selangor State Structure Plan 2035 (Amendment).'],
['Need to Amend the Selangor State Structure Plan 2035','Need for Amendment','Findings from monitoring the original plan, planning agendas, demographic and economic trends, land use changes, key projects and issues.'],
['Planning Parameters of the Selangor State Structure Plan 2035 (Amendment)','Planning Parameters','Selangor’s national significance, the state government’s aspirations, development potential, strategic issues and projections to 2035.'],
['Strategic Directions and Development Concept','Directions & Concept','The aspiration for a Productive, Progressive and Smart Selangor is translated into three pillars, 17 strategic directions and a spatial development concept.'],
['Policies of the Selangor State Structure Plan 2035 (Amendment)','Policies & Initiatives','73 policies and 534 implementation initiatives according to the official Gazette summary, organised by pillar, strategic direction and implementing agency.'],
['Strategic Land Use Plan of the Selangor State Structure Plan 2035 (Amendment)','Strategic Land Use Plan','Spatial translation of policies and initiatives into indicative plans, based on development constraints, strategic principles and land use components.'],
['Management, Implementation and Monitoring of the Selangor State Structure Plan 2035 (Amendment)','Management & Monitoring','Planning organisation, smart governance, proposed implementation mechanisms and monitoring of policies and initiatives.']
];
const topicEN=[
[
['Introduction','The original Selangor Structure Plan 2035 was gazetted on 2 February 2017 (Gazette No. 301). The amendment considers periodic review, development trends and new planning agendas.'],
['Definition of a Structure Plan','A written statement of strategic policies and proposals for development, land use, the environment, communications, traffic, well-being and economic growth.'],
['Functions of a Structure Plan','Seven functions: fulfil statutory requirements; translate new policies; complete the national, structure and local plan system; formulate goals and policies; coordinate public and private decisions; provide a local plan framework; include matters determined by the state and national planning councils.'],
['Legal framework and need for amendment','Subsections 8(1), 11(1) and 11(2) of Act 172 underpin preparation and amendment as described in the document. New global, national and state agendas are also considered.'],
['Study area','The entire State of Selangor on the west coast of Peninsular Malaysia, bordering Perak, Pahang, Negeri Sembilan and the Federal Territories of Kuala Lumpur and Putrajaya.'],
['Preparation process of the amended plan','Four stages: reset goals, pillars and directions; prepare the draft; approval and gazettement; update the LPFNS system.']
],
[
['Monitoring and Outcome Assessment Report (LPPO)','LPPO measures policy achievement following the 2017 gazettement, assessing initiatives, indicators and outcomes.'],
['Overall policy implementation status','Of 70 policies, 64 were retained, 3 require improvement and 3 are no longer relevant. Initiative implementation: 358 implemented, 34 not yet implemented and 2 no longer applicable. Initiative assessment: 368 retained, 65 improved and 14 removed.'],
['Policy achievement and outcome assessment','The assessment covers 70 policies, 447 initiatives, 104 indicators and 51 outcomes. These figures refer to the original plan, not the new policies.'],
['Assessment of spatial development directions','Local plan proposal maps and First Selangor Plan projects were assessed to coordinate spatial directions across districts and local authorities.'],
['Incorporating planning agendas','Structure plan policies are aligned with global, national and state planning agendas.'],
['Global level','The 2030 Agenda (SDGs), New Urban Agenda and frameworks for sustainable development, resilience and well-being.'],
['National level','The document identifies 20 national policies, including NPP4, the Twelfth Malaysia Plan, the Second National Urbanisation Policy and National Rural Physical Planning Policy.'],
['State level','Eight state policies are incorporated, including the First Selangor Plan. Smart cities, resilience, the economy and big data are also addressed.'],
['Selangor development trends','Population, economic growth and 2022 land use provide context for the amendment.'],
['Current population and economic growth','In 2022: 7,050,300 residents, 25.5% contribution to national GDP, RM384.9 billion GDP and 11.9% GDP growth.'],
['Selangor land use 2022','Figure 2.2 shows 568,229.07 ha of non-built-up land (71.73%) and 223,887.02 ha of built-up land (28.27%).'],
['New development issues, challenges and potential','Seven issues: climate change, traffic congestion, food security, digital economy, post-COVID urban planning, establishment of SUO and IMT-GT growth.'],
['Key projects','Seven key projects: IDRISS, ZPE SMG, SABDA, SARP, KLIA Aeropolis, ECRL and Shah Alam Sports Complex.']
],
[
['Quality Growth and People-Centred Development Policy','Planning prioritises quality growth, community well-being, environmental conservation and green neighbourhoods.'],
['Selangor’s national importance','A major contributor to the national economy, with Port Klang, investment and connectivity playing key roles.'],
['Selangor planning and development directions','Align state development strategies with government policies and the needs of people and the economy.'],
['Development potential and strategic issues','Potential and challenges are considered from economic, social and physical perspectives.'],
['Development potential','Economic potential includes aquaculture and industry; social potential includes green neighbourhoods and sustainable technology; physical potential includes urban regeneration and balanced land use.'],
['Projections','All Chapter 3.5 projections are based on the Selangor Structure Plan 2035 gazetted in 2017, not current actual figures.'],
['Population and human resource projections','Population projected at 9.0 million in 2035, with 2.0% average growth and 78.5% labour force participation. See Tables 3.1–3.3.'],
['Economic base projections','GDP is projected to rise across services, manufacturing, construction, agriculture and other sectors. See Table 3.4.'],
['Industrial land requirements','2035 industrial land demand is projected at 24,291 ha. Providing strategic sites with infrastructure is a challenge (Table 3.5).'],
['Commercial floor space requirements','45,800,205 m² is required by 2035; Petaling has the highest requirement (31.95%). Table 3.6.'],
['Tourist arrival projections','23,677,547 tourist arrivals are projected in 2035 at 6% annual growth. Table 3.7.'],
['Housing requirements','598,562 new homes are required according to Table 3.8. Policy MM1 P1 rounds the target to 600,000 additional units.'],
['Community facility projections','Tables 3.9–3.14 cover schools, fire and police services, healthcare, cemeteries and recreation; projections need refinement in local plans.'],
['Agriculture, forestry and mining projections','Agricultural land is projected at 268,601 ha in 2035; paddy cultivation remains at 18,610 ha. See Tables 3.15–3.16 for crops and permanent reserved forests.']
],
[
['Development goals','Productive: economy, labour and resource management; progressive: socioeconomic conditions and the environment; smart: spatial development, infrastructure and administration.'],
['Development pillars and strategic directions','Pillar 1 has five directions, Pillar 2 six and Pillar 3 six, as detailed on pages 105–107.'],
['Concentrated development concept and strategy for urban and semi-urban regions','Specialise the functions of cities and their areas of influence to coordinate physical and economic development.'],
['Selangor development strategies and zones','The concept is indicative; individual lot development is subject to the effective local plan. Zones include urban areas, resources and environmentally sensitive areas, paddy, agriculture, peatland and coastline.'],
['Strategic growth centres','Nine growth centres are identified as economic growth nodes. Functional specialisation supports infrastructure and services provision.']
],
[
['Introduction','Reading structure: development pillar → strategic direction → policy → implementation initiative. Lead agencies are grouped under planning, implementation, enforcement and monitoring.'],
['Pillar 1: Towards a Dynamic, Advanced and Competitive State','11 policies and 78 initiatives, covering the economy, human capital, industry, tourism, ICT, ports and airports.'],
['Economic and human capital development','Policies BM1–BM3: digital economy, household income and human capital development.'],
['Industrial development','Policies BM4–BM6: high technology, industrial clusters and small and medium-sized industries.'],
['Tourism development','Policies BM7–BM8: tourism products and supporting facilities.'],
['Strengthening information and communication technology (ICT)','Policy BM9: broadband networks and digital infrastructure.'],
['Port (sea and inland) and airport development','Policies BM10–BM11: ports and aviation hubs.'],
['Pillar 2: Towards a Sustainable and Resilient State','36 policies and 281 initiatives covering urban and rural areas, agriculture, sensitive areas and heritage, environmental quality, drainage, waste, green technology and smart cities.'],
['Urban and rural settlement development','Policies MP1–MP11: urban growth, urban boundaries, TOD, industrial areas and settlements.'],
['Agricultural development','Policies MP12–MP15: key agricultural areas, productivity, agro-based industry and urban farming.'],
['Management of environmentally sensitive areas, natural resources and heritage','Policies MP16–MP23: sensitive areas, forests, wildlife, mining, coastlines, water resources and heritage.'],
['Environmental quality','Policies MP24–MP25: environmental quality and holistic management.'],
['Drainage, sewage, solid and toxic waste management','Policies MP26–MP31: river basins, drainage, sewerage, waste reduction and management.'],
['Green technology, low-carbon cities and smart cities','Policies MP32–MP36: green technology, disaster risks, SUO, LUO and smart cities.'],
['Pillar 3: Towards a Resource-Efficient and Liveable State','26 policies and 175 initiatives according to the Gazette summary; housing, community facilities, transport, water and utilities.'],
['Housing development','Policies MM1–MM6: housing according to needs, affordable ownership and rental, green neighbourhoods and squatter settlements.'],
['Community, recreation and sports facilities','Policies MM7–MM14: education, health, safety, religion, welfare, community centres and recreation.'],
['Connectivity and transport','Policies MM15–MM19: travel demand management, public transport, supporting facilities, accessibility and road safety.'],
['Water supply','Policies MM20–MM24: raw water quality, storage, supply schemes, treated water and non-revenue water.'],
['Utilities provision','Policies MM25–MM26: electricity and natural gas supply.']
],
[
['Introduction','The strategic plan guides local and special area plans, investment directions and planning control. Lot-specific proposals remain subject to the effective local plan.'],
['Development suitability and constraints plan','Screening uses four main categories: built-up land (including committed development), environmentally sensitive areas, productive agriculture, and infrastructure and utilities.'],
['Basis for the Strategic Land Use Plan','Three strategic components: concentrated urban and semi-urban development, strategic principles, and policies and initiatives. Five strategic principles are described in Chapter 6.'],
['Strategic Land Use Plan','Five principal components: major land uses, economic growth centres, environmentally sensitive areas, transport and connectivity, and infrastructure and utilities.']
],
[
['Introduction','Implementation involves coordination across state and local levels and the roles of multiple agencies.'],
['Selangor town and country planning organisation','Three levels: federal (MPFN, MNKT, MTN), state (MMKN, JPNS, PLANMalaysia Selangor and implementing agencies), local (local authorities and district and land offices).'],
['Efficient and smart state planning governance','Two approaches: investor-friendly practices and ease of doing business, and the State Urban Observatory (SUO).'],
['Investor-friendly practices and ease of doing business','SPEED Selangor, coordinated approvals, One Stop Centres, incentives and reduced bureaucracy, with approval time and investor satisfaction KPIs.'],
['Implementation of State Urban Observatory (SUO)','Integrated data hub for data collection, intelligent analysis, evidence-based planning, monitoring and evaluation.'],
['Management and implementation planning','Implementation through JPNS and PLANMalaysia Selangor, coordinating local authorities and technical agencies.'],
['Proposed Implementation and Monitoring Committee','A subcommittee under JPNS, proposed to be chaired by the State Secretary with PLANMalaysia Selangor as secretary.'],
['Structure plan policies in state administration','The plan’s policies should guide coordination of policy and development in state administration.'],
['Strengthening local authorities and monitoring agencies','Strengthen local authorities and agencies in smart cities, urban observatories, investment, development facilitation and recycling.'],
['Enforcing Section 20A of Act 172','The document describes the requirement for government agencies to consult the State Planning Committee on proposed development activities in the state.'],
['Structure plan monitoring','Three measures: achievement, compliance, and control and enforcement. Periodic monitoring every five years after gazettement.']
]
];
const pageEN=[
['Introduction & legal framework','Study area','Preparation process'],
['Monitoring report (LPPO)','Planning agendas','Development trends','Issues, challenges & potential','Key projects'],
['Policies, significance & directions','Population & economic projections','Sector requirements'],
['Development goals','Pillars & strategic directions','Development concept & strategy'],
['Policy & initiative summary','Pillar 1 · Dynamic, advanced & competitive','Pillar 2 · Sustainable & resilient','Pillar 3 · Resource-efficient & liveable','Interactive Policy Hub'],
['Introduction & development constraints','Basis of the strategic plan','Strategic land use plan'],
['Introduction & organisational structure','Efficient & smart governance','Management & implementation','Structure plan monitoring']
];
const pillarEN=[
['Towards a Dynamic, Advanced and Competitive State','Competitiveness and economic growth towards a high-income state','Focus on high-value industries and Industry 4.0','Tourism potential and supporting facilities','Strengthen digital infrastructure','Strengthen major trade and transport hubs'],
['Towards a Sustainable and Resilient State','Improve urban growth management','Agricultural development and food security','Conserve environmentally sensitive areas, natural resources and heritage','Improve environmental quality','Improve drainage and waste management','Apply green technology in energy, water, buildings, waste and transport'],
['Towards a Resource-Efficient and Liveable State','Adequate, affordable, quality and safe housing','Education, health and safety facilities','Inclusive religious, public, recreational and sports facilities','Integrated, quality, efficient and sustainable transport','Adequate and clean water supply','Adequate, reliable and efficient utilities']
];
const mapEN=['Study area','Selangor land use 2022','Selangor State Structure Plan 2035 (Amendment) development concept','Selangor development strategies and zones','Development suitability and constraints plan','Strategic Land Use Plan','Structure Plan Implementation and Monitoring Committee'];
const projectEN=[
['Integrated Development Region in Southern Selangor','Sepang and Kuala Langat · 40,000 acres','Integrated private investment development supported by state and federal facilities and incentives.'],
['Selangor Maritime Gateway Economic Development Zone','56 km of Klang River · 27,960 ha','Two major zones from upstream to downstream, including surrounding islands; master plan, IWRM and riverfront development.'],
['Sabak Bernam Development Area','Sabak Bernam · 99,262.63 ha','Five pillars: agriculture, industry, tourism, infrastructure and public facilities; an estimated 3,600 jobs and RM248 million annual revenue.'],
['Subang Airport Regeneration Plan','LTSAAS · 2023–2027 (document timeline)','Seven components including aerospace, MRO, R&D, general aviation, business aviation, urban air mobility and regional commercial flights.'],
['KLIA Aeropolis','100 km² · 2015–2030 (document timeline)','Three core clusters: air cargo and logistics, aerospace and aviation, MICE and leisure.'],
['East Coast Rail Link','Five stations in Selangor','ITT Gombak, Bandar Serendah, Puncak Alam, Kapar and Jalan Kastam.'],
['Shah Alam Sports Complex Development','Shah Alam · 2022–2026 (document timeline)','Local economic regeneration, flood mitigation and traffic flow improvements through LRT3.']
];
const focusEN=[
[
['RSN guides Selangor’s development to 2035. This chapter explains its purpose, statewide coverage, preparation and gazettement.','A shared guide for coordinating state development and local plans.'],
['Role of the plan','What does a structure plan do?','The plan sets strategic policies for land use, physical development, the economy, well-being, the environment and traffic. It coordinates public and private decisions and provides a framework for local plans.','main functions','legal framework'],
['State coverage','What area does the plan cover?','The study covers the entire state of Selangor. Planning across district and local authority boundaries coordinates land use, facilities and infrastructure at state level.','districts','local authorities'],
['Need for review','Why was the original plan amended?','The original plan was gazetted on 2 February 2017 (No. 301). The amendment considers periodic review, changing development trends and new planning agendas. It was gazetted on 19 March 2026.','original gazette','amendment gazette'],
['Preparation process','How was the plan prepared?','Four stages: reset goals, pillars and directions; prepare the draft; approval and gazettement; update the Selangor Physical Planning Reporting System (LPFNS).','main stages','monitoring system']
],
[
['This chapter evaluates the original plan and population, economic and land use trends, identifying new agendas, issues and projects.','The amendment keeps the plan relevant as development changes.'],
['Plan performance','What did the original plan assessment find?','Of 70 policies assessed, 64 were retained, three require improvement and three are no longer relevant. LPPO also assesses initiatives, indicators and outcomes.','original policies retained','original initiatives assessed'],
['State trends','What was Selangor like in 2022?','In 2022 Selangor had 7.05 million people and contributed 25.5% to national GDP. Non-built-up land covered 71.73% of the state and built-up land 28.27%.','population in 2022','share of national GDP in 2022'],
['New issues','Which issues and challenges are addressed?','Seven issues: climate change, congestion, food security, the digital economy, post-COVID planning, establishment of SUO and Indonesia–Malaysia–Thailand Growth Triangle development.','key issues','profile base year'],
['Agendas & projects','How are agendas and major projects coordinated?','Global, national and state agendas are aligned through policy review. Seven major projects cover Southern Selangor, Klang River, Sabak Bernam, Subang Airport, KLIA Aeropolis, ECRL and Shah Alam Sports Complex.','national policies','key projects']
],
[
['This chapter explains Selangor’s role, development potential and projected population and sector needs to 2035.','Projections are from the original 2017 plan, not current actual figures or guaranteed outcomes.'],
['Population','What population is projected?','The original plan projects nine million people in 2035 with average annual population growth of 2.0%. Labour force participation is projected at 78.5%, guiding employment and facilities planning.','2035 population projection','projected labour force participation'],
['Housing','What housing is needed by 2035?','The projection estimates 598,562 new homes. Housing policy uses a rounded target of 600,000 additional units to guide provision according to needs.','housing units (projection)','rounded target units'],
['Economy & industry','What space does the economy need?','Selangor needs strategic industrial areas with infrastructure and commercial floor space. 2035 projections indicate about 24,291 ha of industrial land and 45.8 million m² of commercial floor space.','industrial land (projection)','commercial floor space'],
['Facilities & resources','What social facilities and resources are needed?','Projections cover schools, health, safety, recreation, cemeteries and agriculture. Agricultural land is projected at 268,601 ha in 2035, with paddy at 18,610 ha.','agriculture (2035 projection)','paddy (projection)']
],
[
['Selangor’s Productive, Progressive and Smart aspiration becomes development goals, strategic pillars and a spatial development concept.','The economy, quality of life, environment and accessibility are planned in balance.'],
['Goals','What is Selangor’s 2035 aspiration?','Productive prioritises the economy, labour and resources. Progressive focuses on socioeconomic conditions and the environment. Smart emphasises spatial development, infrastructure and administration.','development aspirations','plan horizon'],
['Pillars & directions','How are the goals translated into action?','Three pillars establish 17 strategic directions: five for a dynamic, advanced and competitive state; six for a sustainable and resilient state; six for a resource-efficient and liveable state.','development pillars','strategic directions'],
['Spatial concept','Where is development directed?','Concentrated urban and semi-urban development coordinates city functions and their influence areas. Zones cover urbanisation, resources and sensitive areas, paddy, agriculture, peatlands and the coast. Proposals are indicative.','focus region','area of influence'],
['Growth centres','What do strategic growth centres do?','Nine strategic growth centres are identified as economic nodes with distinct functions, helping coordinate economic activity, facilities and infrastructure.','strategic growth centres']
],
[
['73 policies and 534 implementation initiatives are organised by three pillars, strategic directions and agency roles.','Planned actions span the economy, environment, housing and mobility.'],
['Policy structure','How are policies and actions organised?','The structure begins with development pillars, followed by strategic directions, policies and implementation initiatives. The Gazette summary identifies 73 policies and 534 initiatives with planning, implementation, enforcement and monitoring agencies.','strategic policies','implementation initiatives'],
['Pillar 1','Dynamic, advanced and competitive state','Focus on the economy, human capital, industry, tourism, ICT, ports and airports to support economic growth, productivity and competitiveness.','of 73 policies','of 534 initiatives'],
['Pillar 2','Sustainable and resilient state','Covers urban and rural settlements, agriculture, environmentally sensitive areas, resources and heritage, environmental quality, drainage, waste, green technology and smart cities.','of 73 policies','of 534 initiatives'],
['Pillar 3','Resource-efficient and liveable state','Focus on housing, community facilities, recreation and sports, connectivity and transport, water and utilities to support daily needs and well-being.','of 73 policies','of 534 initiatives']
],
[
['This chapter translates policies and initiatives into spatial plans based on land suitability, constraints and infrastructure networks.','The plan guides strategic direction; lot proposals remain subject to the effective local plan.'],
['Purpose of the plan','What is the strategic plan for?','The Strategic Land Use Plan describes the state’s physical development direction and guides local plans (RT), special area plans (RKK), investment and planning control. It is not lot-level development approval.','Local Plan','Special Area Plan'],
['Land screening','How is development suitability assessed?','Four screening categories: built-up and committed land, sensitive areas, productive agriculture, and infrastructure and utilities. Screening identifies constraints and potential areas.','screening categories','environmentally sensitive areas'],
['Strategic principles','How is the plan formed?','Five principles: concentrated dispersal, physical conditions, development zones, growth centre hierarchy and connectivity. These integrate urban and semi-urban concepts with policies and initiatives.','strategic components','strategic principles'],
['Land use components','What does the plan show?','Five components: major land uses, economic growth centres, sensitive areas, transport and connectivity, and infrastructure and utilities. Together they show the relationship between development, conservation and facilities.','main plan components']
],
[
['This chapter explains who implements the plan’s policies, how agencies coordinate and how achievements are monitored.','Implementation and periodic evaluation turn gazetted policies into actions.'],
['Organisational structure','Who is responsible?','Planning is coordinated across federal, state and local levels. The Selangor State Planning Committee (JPNS), PLANMalaysia Selangor, implementing agencies, local authorities and district and land offices have implementation roles.','administrative levels','local level'],
['Smart governance','How is implementation facilitated?','Two approaches: investor-friendly practices and ease of doing business (including SPEED Selangor), and State Urban Observatory (SUO) as an integrated data hub for analysis, evidence-based decisions and monitoring.','key approaches','integrated data hub'],
['Policy implementation','How are agency actions coordinated?','The document proposes an Implementation and Monitoring Committee under JPNS, with PLANMalaysia Selangor as secretary, and stresses stronger local authorities and monitoring agencies and policy coordination within state administration.','state coordination','local implementation'],
['Monitoring','How are plan outcomes measured?','Three assessment aspects: target achievement, policy and land use compliance (including SISMAPS), and control and enforcement. Agencies report outcomes to the committee for follow-up, with periodic monitoring every five years after gazettement.','assessment aspects','monitoring cycle']
]
];
const policyEN=[
'Stimulate and diversify Selangor’s economy through the digital economy.',
'Increase residents’ incomes towards high-income targets and reduce poverty.',
'Develop sufficient knowledgeable and skilled human capital for diverse economic sectors.',
'Develop Selangor as a high-technology and digital economy centre and regional centre of production excellence.',
'Continue supporting and strengthening clustered industrial development.',
'Empower small and medium-sized industries by developing manufacturing and high-technology industry supply chains.',
'Strengthen tourism product potential and deliver integrated, sustainable development.',
'Improve tourism supporting facilities and accessibility.',
'Expand and improve broadband network services and digital infrastructure.',
'Continue supporting and facilitating sea and inland port development.',
'Strengthen airport development as a major aviation hub in Asia.',
'Prioritise urban development in existing urban areas of Petaling, Klang, Gombak and Hulu Langat and major growth centres in Hulu Selangor, Kuala Selangor, Sabak Bernam, Sepang and Kuala Langat.',
'Control urban sprawl using established urban boundaries.',
'Prioritise infill, brownfield development and urban renewal for new development in urban areas.',
'Emphasise smart growth through transit-oriented development (TOD) in new development.',
'Deliver integrated and complementary urban development according to the established urban hierarchy and functions.',
'Develop commercial space according to the needs and functions of commercial and service centres.',
'Coordinate national conurbation development between Selangor local authorities, Kuala Lumpur, Putrajaya, Pahang, Perak and Negeri Sembilan to achieve integrated development.',
'Develop industrial areas sustainably according to needs and in conducive environments.',
'Plan and develop rural settlements in an integrated manner with urban development.',
'Plan strategically located Malay Reserve Land and encourage more economically viable property development.',
'Coordinate planning and development of Orang Asli reserves and areas with surrounding development.',
'Retain and preserve key agricultural food production areas (KPU) to contribute to national food security.',
'Increase commercial and economically viable agricultural productivity (crops, livestock and fisheries).',
'Improve and strengthen agro-based industry activity and competitiveness.',
'Encourage development and expansion of urban agriculture in urban and suburban areas.',
'Manage environmentally sensitive areas (KSAS) according to sensitivity levels and integrate them into overall land use planning.',
'Retain permanent reserved forests (HSK) covering at least 31% of Selangor and manage them sustainably as full protection zones.',
'Retain and conserve Central Forest Spine (CFS) ecological networks and community forests.',
'Manage and develop mining and quarrying sustainably and economically.',
'Plan and manage Selangor’s coastal areas in line with ICM, ICZM and the National Physical Plan for Coastal Zones.',
'Closely control and consistently monitor activities identified as causes of water pollution, in line with Integrated River Basin Management (IRBM).',
'Control, manage and protect all water sources and catchments sustainably in accordance with life-support environmentally sensitive area requirements.',
'Conserve areas of natural and cultural heritage to create a heritage city identity.',
'Improve urban environmental quality to create healthier, safer, more comfortable and prosperous communities.',
'Implement holistic integrated environmental planning and management through participation, collaboration and cooperation of all stakeholders.',
'Manage river basins efficiently, effectively and in an integrated manner through implementation and gazettement of IRBM plans.',
'Protect and conserve rivers and their riparian areas and activate their use as valuable assets.',
'Improve surface runoff management and provide comprehensive, integrated and efficient urban drainage systems.',
'Improve and expand sewerage systems and facilities through environmentally friendly approaches.',
'Encourage solid waste reduction and increase recycling to achieve at least a 30% recycling rate in 2035.',
'Implement more effective and environmentally friendly solid and toxic waste management systems.',
'Encourage and facilitate green technology development in energy and water supply, buildings, waste management and transport.',
'Mainstream disaster risk management in state development planning and management.',
'Implement Selangor Urban Observatory (SUO) to coordinate, integrate and manage big data at state level.',
'Implement Local Urban Observatories (LUO) at local authority level to improve urban management efficiency.',
'Expand smart city and low-carbon city implementation in district planning and development.',
'Provide housing according to needs, with diverse types and costs.',
'Provide sufficient quality affordable homes according to needs.',
'Implement affordable rental housing programmes to enable lower-income groups to live comfortably.',
'Equip housing developments with supporting facilities meeting standards and current planning guidelines.',
'Encourage green neighbourhood technologies and concepts, safe city elements and barrier-free environments in new housing.',
'Continue squatter resettlement programmes in line with the zero-squatter target.',
'Provide education and learning facilities from basic to tertiary levels for all groups, supporting lifelong learning and Selangor as a national education hub.',
'Upgrade and increase primary and secondary schools according to current demand and needs.',
'Provide sufficient, higher-quality and efficient healthcare facilities and services according to population needs.',
'Provide quality safety facilities and services according to current demand and needs.',
'Provide places of worship and burial facilities according to current demand and needs.',
'Provide welfare facilities according to demand and the needs of target groups.',
'Provide an integrated community centre in every settlement with quality community facilities serving all population groups.',
'Provide public parks, recreation, open spaces and sports facilities in an integrated manner according to their hierarchy.',
'Implement travel demand management to create sustainable urban transport systems.',
'Strengthen Selangor public transport services to achieve the modal split target.',
'Provide safe and user-friendly transport support facilities sufficiently, comprehensively and continuously.',
'Improve accessibility comprehensively, efficiently and sustainably.',
'Prioritise safety for all road users, including pedestrians, motorcyclists and cyclists, in all development areas.',
'Conserve and protect river water quality as a raw water source from pollution.',
'Explore and improve raw and treated water storage capacity and availability through new sources.',
'Manage interstate and inter-basin raw water supply schemes comprehensively, integrally and holistically.',
'Improve service levels, operating systems and treated water quality.',
'Reduce non-revenue water (NRW) from 34.4% in 2012 to 21.0% by 2035.',
'Provide sufficient electricity with a high level of supply reliability.',
'Increase natural gas use.'
];
/* Exact UI phrases, including labels produced dynamically by the chapter renderer. */
const pairs=`
Langkau ke kandungan|Skip to content
Jabatan Perancangan Bandar dan Desa|Department of Town and Country Planning
Negeri Selangor|Selangor State
Jabatan Perancangan Bandar dan Desa Negeri Selangor|Selangor Department of Town and Country Planning
Perancangan Merangkumi Semua|Planning Beyond Tomorrow
Rancangan Struktur|Structure Plan
Negeri Selangor 2035|Selangor State 2035
(Pengubahan)|(Amendment)
Rancangan Struktur Negeri Selangor 2035 (Pengubahan)|Selangor State Structure Plan 2035 (Amendment)
RS Negeri Selangor 2035 (Pengubahan)|Selangor State Structure Plan 2035 (Amendment)
Rancangan Struktur Negeri Selangor 2035 (Pengubahan) — Halaman utama|Selangor State Structure Plan 2035 (Amendment) — Home
Navigasi utama|Main navigation
Menu Utama|Home
Dokumentasi & Bab|Documentation & Chapters
Dokumen & Video|Documents & Video
Dokumen & video|Documents & Video
Cari dalam StoryMap|Search the StoryMap
Cari...|Search...
Pilih bahasa|Select language
Buka menu|Open menu
PORTAL INTERAKTIF RSN SELANGOR 2035|SELANGOR 2035 INTERACTIVE STRUCTURE PLAN
Rancangan Struktur Negeri Selangor 2035 (Pengubahan). Warta No. 1000, 19 Mac 2026.|Selangor State Structure Plan 2035 (Amendment). Gazette No. 1000, 19 March 2026.
WARTA NO. 1000, 19 MAC 2026|GAZETTE NO. 1000, 19 MARCH 2026
RANCANGAN STRUKTUR NEGERI|STATE STRUCTURE PLAN
Rancangan Struktur Negeri|State Structure Plan
NEGERI SELANGOR|STATE OF SELANGOR
Selangor Negeri Produktif, Progresif dan Pintar|Selangor: A Productive, Progressive and Smart State
— Perancangan Melangkaui Kelaziman|— Planning Beyond the Conventional
Perancangan spatial strategik ke arah pembangunan mampan, berdaya saing dan berdaya huni merangkumi 9 daerah, 12 PBT, 73 dasar dan 534 inisiatif pelaksanaan.|Strategic spatial planning for sustainable, competitive and liveable development across 9 districts and 12 local authorities, with 73 policies and 534 implementation initiatives.
Mula Teroka|Start exploring
Lihat Peta Interaktif|View interactive map
Terokai peta interaktif sembilan daerah Selangor|Explore the interactive map of Selangor’s nine districts
Sempadan sembilan daerah Selangor yang dipermudah|Simplified boundaries of Selangor’s nine districts
9 Daerah|9 Districts
Sempadan dipermudah · klik untuk teroka|Simplified boundaries · click to explore
Ilustrasi konsep pembangunan bandar · bukan foto lokasi sebenar|Urban development concept illustration · not an actual location photograph
Senarai Bab|Chapter list
Senarai bab|Chapter list
Jelajah RSN Selangor|Explore the Selangor Structure Plan
Terokai perancangan negeri melalui tujuh bab dalam dokumen WARTA.|Explore the state’s planning through seven chapters of the Gazette.
Ringkasan RSN Selangor 2035|Selangor 2035 Structure Plan at a Glance
Semua angka penting pelan pembangunan negeri dalam satu paparan.|All the key figures of the state development plan in one view.
Ringkasan Rasmi|Official summary
Bab|Chapter
Struktur WARTA|Gazette structure
Teras Pembangunan|Development Pillars
Teras utama RSN 2035|Core pillars of the 2035 plan
Ekonomi & Digital|Economy & Digital
Mampan & KSAS|Sustainability & ESA
Berdaya Huni|Liveability
Hala Tuju Strategik|Strategic Directions
Hala tuju pembangunan|Development directions
Kumulatif mengikut teras|Cumulative by pillar
Dasar|Policies
Dasar strategik WARTA|Gazetted strategic policies
Inisiatif Pelaksanaan|Implementation Initiatives
Pelan tindakan|Action plan
Klik kad untuk terokai perincian|Click a card to explore details
Petunjuk warna teras|Pillar colour legend
Teras 1: Ekonomi & Digital|Pillar 1: Economy & Digital
Teras 2: Mampan & KSAS|Pillar 2: Sustainability & ESA
Teras 3: Berdaya Huni|Pillar 3: Liveability
Terokai setiap bab|Explore each chapter
RANCANGAN STRUKTUR NEGERI SELANGOR 2035 (PENGUBAHAN)|SELANGOR STATE STRUCTURE PLAN 2035 (AMENDMENT)
Telusuri tujuh bab utama RSN Selangor 2035 — skrol atau pilih kad di bawah untuk meneroka.|Explore the seven main chapters of the Selangor Structure Plan 2035 — scroll or select a card below to explore.
Pilih bab dan fokus untuk memahami perancangan, angka penting serta tindakan RSN.|Choose a chapter and focus topic to understand the plan, key figures and actions.
7 Bab|7 Chapters
26 Halaman StoryMap|26 StoryMap Pages
Tujuh bab RSN Selangor|Seven chapters of the Selangor Structure Plan
karusel|carousel
Pilih topik|Choose a topic
RSN ialah pelan induk pembangunan Selangor hingga 2035, meliputi dasar dan penyelarasan pembangunan seluruh negeri.|The plan guides Selangor’s development to 2035, covering policies and coordination across the state.
Kenapa penting?|Why does it matter?
Ringkasan semua topik|Summary of all topics
Lihat gambar bab dalam paparan penuh|View chapter image in full screen
Paparan penuh|Full view
Visual daripada video RS Negeri Selangor 2035 (Pengubahan)|Visual from the Selangor Structure Plan 2035 (Amendment) video
Fokus utama bab|Key chapter topics
Pilih fokus utama bab|Choose a key chapter topic
Terokai topik ini|Explore this topic
Pilih bab|Choose a chapter
Automatik|Automatic
Navigasi manual|Manual navigation
Jeda sementara|Temporarily paused
Navigasi karusel|Carousel navigation
Bab sebelumnya|Previous chapter
Bab seterusnya|Next chapter
Kemajuan autoplay bab|Chapter autoplay progress
Pilih bab 01 hingga 07|Choose chapters 01 to 07
Rujuk dokumen asal bagi jadual, rajah, pelan subjek dan perincian yang lengkap.|Refer to the original document for complete tables, diagrams, subject plans and details.
Muka hadapan rasmi RS Negeri Selangor 2035 (Pengubahan)|Official cover of the Selangor Structure Plan 2035 (Amendment)
Dokumen WARTA No. 1000 · 19 Mac 2026 · 473 halaman|Gazette No. 1000 · 19 March 2026 · 473 pages
Buka PDF asal ↗|Open original PDF ↗
Video RS Negeri Selangor 2035|Selangor Structure Plan 2035 video
Video rujukan yang disediakan melalui Google Drive.|Reference video provided via Google Drive.
Tonton video|Watch video
Navigasi footer|Footer navigation
Pautan pantas|Quick links
Halaman utama|Home
Halaman Utama|Home
Rujukan|References
Dokumen WARTA|Gazette document
No. 1000 · 19 Mac 2026|No. 1000 · 19 March 2026
Tonton video rujukan|Watch reference video
StoryMap RS Negeri Selangor 2035 (Pengubahan)|Selangor Structure Plan 2035 (Amendment) StoryMap
Kembali ke atas|Back to top
Tutup|Close
Skrol tetikus, pilih kad bab atau fokus untuk meneroka.|Scroll, select a chapter card or choose a focus topic to explore.
Bab bertukar secara automatik. Skrol tetikus atau pilih kad untuk meneroka sendiri.|Chapters advance automatically. Scroll or select a card to explore at your own pace.
Skrol ↑ / ↓ atau pilih kad|Scroll ↑ / ↓ or select a card
Cari topik atau kata kunci dalam bab ini|Search topics or keywords in this chapter
Tiada topik sepadan. Cuba kata kunci lain.|No matching topics. Try another keyword.
Ringkasan kandungan WARTA No. 1000, 19 Mac 2026. Dokumen asal kekal sebagai rujukan rasmi bagi perincian penuh dan tafsiran dasar.|Summary of Gazette No. 1000, 19 March 2026. The original document remains the official reference for full details and interpretation.
Petikan visual daripada video RS Negeri Selangor 2035 (Pengubahan).|Visual excerpt from the Selangor Structure Plan 2035 (Amendment) video.
Buka imej resolusi penuh ↗|Open full-resolution image ↗
Buka PDF WARTA asal ↗|Open original Gazette PDF ↗
Peta Interaktif Negeri Selangor|Selangor State Interactive Map
Terokai sembilan daerah Selangor. Pilih daerah pada peta atau senarai untuk melihat sempadannya.|Explore Selangor’s nine districts. Select a district on the map or list to see its boundaries.
Daerah|District
Semua daerah|All districts
Lihat semua daerah|View all districts
Peta interaktif sembilan daerah Selangor|Interactive map of Selangor’s nine districts
Memuatkan peta…|Loading map…
Sempadan daerah dipermudah|Simplified district boundary
Sempadan daerah daripada shapefile pengguna yang digunakan dalam StoryMap Rancangan Pemajuan Selangor; dipermudah pada 0.003° untuk paparan web, bukan rujukan ukur atau pewartaan rasmi.|District boundaries from the user’s shapefile used in the Selangor Development Plan StoryMap; simplified at 0.003° for web display, not official survey or gazette boundaries.
Lihat pelan kawasan kajian WARTA ↗|View Gazette study area plan ↗
Pelan strategik & wilayah ekonomi →|Strategic plan & economic regions →
Peta interaktif tidak dapat dimuatkan. Sila rujuk pelan kawasan kajian WARTA di bawah.|The interactive map could not load. Please refer to the Gazette study area plan below.
Memuatkan kandungan dokumen…|Loading document content…
Halaman PDF|PDF page
← Sebelum|← Previous
Seterusnya →|Next →
Lapisan teks diekstrak secara automatik; format lajur, jadual dan grafik boleh berbeza daripada dokumen asal. Untuk semakan rasmi, buka PDF.|Text is extracted automatically; columns, tables and graphics may differ from the original. For official verification, open the PDF.
Halaman ini mengandungi imej atau grafik tanpa lapisan teks. Rujuk PDF asal.|This page contains an image or graphic with no text layer. Refer to the original PDF.
Halaman tidak dapat dimuatkan. Sila buka dokumen asal.|The page could not load. Please open the original document.
Perancangan|Planning
Pelaksanaan|Implementation
Penguatkuasaan & Pemantauan|Enforcement & Monitoring
Rujuk jadual asal|Refer to original table
Baca dasar dalam dokumen →|Read policy in the document →
Singkatan agensi dan kandungan diekstrak daripada jadual asal. Untuk semakan pelan subjek, warna status, susunan jadual atau kelengkapan teks, rujuk PDF WARTA.|Agency abbreviations and content are extracted from the original tables. For subject plans, status colours, layout or text completeness, consult the Gazette PDF.
Tiada dasar yang sepadan dengan carian.|No policies match the search.
Lihat butiran →|View details →
Semua hala tuju|All strategic directions
Tiada hasil sepadan.|No matching results.
Perincian kandungan|Content details
Perincian kandungan bab|Chapter content details
Hab Dasar Interaktif|Interactive Policy Hub
Halaman bab|Chapter page
Halaman sebelumnya dan seterusnya|Previous and next pages
Baca dokumen asal mengikut halaman →|Read original document by page →
Rujukan bab.|Chapter reference.
Sebelum|Previous
Seterusnya|Next
Baca halaman sumber →|Read source page →
Keluasan negeri|State area
Mukim|Subdistricts
Pihak Berkuasa Tempatan|Local authorities
Sembilan daerah pentadbiran|Nine administrative districts
Proses penyediaan dan pewartaan|Preparation and gazettement
Penetapan semula matlamat, hala tuju dan teras|Reset goals, directions and pillars
Semakan aspirasi negeri dan agenda perancangan.|Review state aspirations and planning agendas.
Penyediaan draf pengubahan|Preparation of draft amendment
Semakan dasar, inisiatif, agensi, pelan dan indikator.|Review policies, initiatives, agencies, plans and indicators.
Kelulusan dan pewartaan|Approval and gazettement
JPNS: 10 Jun 2025; persetujuan MMKN: 17 Oktober 2025; Warta: 19 Mac 2026.|JPNS: 10 June 2025; MMKN approval: 17 October 2025; Gazette: 19 March 2026.
Pengemaskinian sistem LPFNS|Update the LPFNS system
Penyesuaian data GIS, dasar, inisiatif, keberhasilan, indikator dan sasaran.|Update GIS data, policies, initiatives, outcomes, indicators and targets.
Penilaian Rancangan Struktur asal|Assessment of the original Structure Plan
Dasar dikekalkan|Policies retained
3 ditambah baik · 3 tidak lagi relevan|3 improved · 3 no longer relevant
Inisiatif dinilai (LPPO)|Initiatives assessed (LPPO)
368 kekal, 65 ditambah baik, 14 dikeluarkan|368 retained, 65 improved, 14 removed
Inisiatif telah dilaksana|Initiatives implemented
34 belum; 2 tidak lagi diguna pakai|34 not yet implemented; 2 no longer applicable
Indikator penilaian|Assessment indicators
51 keberhasilan|51 outcomes
Angka ini ialah penilaian rancangan asal; bukan jumlah pengubahan 2026.|These figures assess the original plan; they are not the 2026 amendment totals.
Profil sosioekonomi 2022|Socioeconomic profile 2022
Penduduk 2022|Population 2022
5,345,454 pada 2010|5,345,454 in 2010
RM384.9 bilion|RM384.9 billion
KDNK 2022|GDP 2022
Pertumbuhan 11.9%|11.9% growth
Sumbangan KDNK Negara|Contribution to national GDP
Pendapatan penengah isi rumah|Median household income
Guna tanah semasa 2022|Existing land use 2022
Bukan tepu bina · 568,229.07 ha|Non-built-up · 568,229.07 ha
Tepu bina · 223,887.02 ha|Built-up · 223,887.02 ha
Pertanian: 284,637.29 ha (35.93%); hutan: 263,017.75 ha (33.20%).|Agriculture: 284,637.29 ha (35.93%); forest: 263,017.75 ha (33.20%).
Sumbangan sektor kepada KDNK 2022|Sector contribution to GDP 2022
Perkhidmatan|Services
Pembuatan|Manufacturing
Pembinaan|Construction
Pertanian|Agriculture
Perlombongan & pengkuarian|Mining & quarrying
Tujuh isu utama|Seven key issues
Perubahan iklim|Climate change
Kesesakan lalu lintas|Traffic congestion
Jaminan bekalan makanan|Food security
Pengembangan ekonomi digital|Digital economy growth
Perancangan bandar pasca-COVID|Post-COVID urban planning
Penubuhan Selangor Urban Observatory (SUO)|Establishment of Selangor Urban Observatory (SUO)
Pertumbuhan Segitiga Indonesia–Malaysia–Thailand (IMT-GT)|Indonesia–Malaysia–Thailand Growth Triangle (IMT-GT)
Tujuh projek utama · 2.5|Seven key projects · 2.5
Jangka masa dan status merujuk maklumat dalam WARTA, bukan kemas kini status projek semasa.|Timeline and status refer to the Gazette, not current project status.
Unjuran di bawah merupakan unjuran asal daripada RS Negeri Selangor 2035 yang diwartakan pada tahun 2017 (rujuk seksyen 3.5), bukan data sebenar 2035.|These are original projections from the Selangor Structure Plan 2035 gazetted in 2017 (see section 3.5), not actual 2035 data.
Penduduk 2035|Population 2035
Tanah perindustrian 2035|Industrial land 2035
Ruang lantai perniagaan 2035|Commercial floor space 2035
Keperluan tambahan rumah|Additional housing needs
Unjuran penduduk mengikut daerah|Population projection by district
Tahun|Year
Jadual 3.1; unit ribu orang.|Table 3.1; thousands of people.
Keperluan sektor menjelang 2035|Sector requirements by 2035
Kedatangan pelancong|Tourist arrivals
Penyertaan tenaga buruh|Labour force participation
Kawasan pertanian|Agricultural area
Kawasan tanaman padi|Paddy cultivation area
Matlamat pembangunan|Development goals
Produktif|Productive
Ekonomi, tenaga kerja dan pengurusan sumber.|Economy, labour and resource management.
Progresif|Progressive
Sosioekonomi dan persekitaran.|Socioeconomic conditions and the environment.
Pintar|Smart
Pembangunan spatial, infrastruktur dan pengurusan pentadbiran.|Spatial development, infrastructure and administration.
Tiga teras pembangunan · 17 hala tuju strategik|Three development pillars · 17 strategic directions
Teras 3 mempunyai enam hala tuju seperti senarai terperinci halaman 344–346 walaupun perenggan ringkasan halaman 344 menyatakan lima.|Pillar 3 has six strategic directions in the detailed pages 344–346, although the summary paragraph on page 344 states five.
Konsep dan strategi pembangunan spatial|Spatial development concept and strategy
Enam zon pembangunan|Six development zones
Zon Perbandaran|Urban Zone
Galakan pembangunan perbandaran dan pusat pertumbuhan.|Encourage urban development and growth centres.
Zon Pengekalan Sumberjaya dan KSAS|Resource and ESA Conservation Zone
Pemuliharaan kepelbagaian biologi, sumber dan kawasan sensitif.|Conserve biodiversity, resources and sensitive areas.
Zon Pengekalan Padi|Paddy Retention Zone
Pengekalan kawasan Jelapang Padi IADA Barat Laut.|Retain the Northwest IADA rice granary.
Zon Pengekalan Pertanian|Agricultural Retention Zone
Pemeliharaan kawasan pertanian subur dan produktif.|Preserve fertile and productive agricultural areas.
Zon Pemuliharaan Tanah Gambut|Peatland Conservation Zone
Pemuliharaan habitat tanah gambut.|Conserve peatland habitats.
Zon Pemuliharaan Persisiran Pantai|Coastal Conservation Zone
Pengurusan dan pemuliharaan pesisiran secara mampan.|Sustainable coastal management and conservation.
Ringkasan rasmi dasar dan inisiatif|Official policy and initiative summary
Kekal|Retained
Pindaan|Amended
Baharu|New
Jumlah rasmi: 534 (280 kekal, 115 pindaan, 139 baharu).|Official total: 534 (280 retained, 115 amended, 139 new).
Ringkasan WARTA menyatakan 534 inisiatif. Semakan automatik kod jadual terperinci memperoleh 536 rekod (78, 281, 177); angka Teras 3 memerlukan pengesahan lanjut. Paparan jumlah rasmi 534 dikekalkan.|The Gazette summary states 534 initiatives. Automated extraction of detailed table codes found 536 records (78, 281, 177); the Pillar 3 figure requires further verification. The official total of 534 is retained.
Nota semakan →|Verification note →
Semua 73|All 73
Cari dasar|Search policies
Cari kod, tajuk, inisiatif atau agensi…|Search codes, titles, initiatives or agencies…
Hala tuju:|Strategic direction:
Empat kategori halangan pembangunan|Four development constraint categories
Kawasan tepu bina|Built-up area
Termasuk kawasan pembangunan komited|Including committed development
Kawasan Sensitif Alam Sekitar|Environmentally Sensitive Areas
10 kategori KSAS|10 ESA categories
Pertanian produktif|Productive agriculture
Infrastruktur|Infrastructure
Kemudahan infrastruktur & utiliti|Infrastructure & utilities
Lebuh raya, rel, lapangan terbang, pelabuhan dan utiliti|Highways, rail, airports, ports and utilities
Kategori tapisan boleh bertindih; keluasan ini tidak boleh dijumlahkan atau ditolak daripada keluasan negeri untuk menentukan baki potensi pembangunan. Tepu bina Bab 6 termasuk pembangunan komited dan berbeza daripada guna tanah tahun 2022.|Screening categories may overlap; these areas cannot be added or subtracted from the state area to determine remaining development potential. Chapter 6 built-up areas include committed development and differ from 2022 land use.
Pelan rasmi|Official plans
Empat wilayah pembangunan ekonomi|Four economic development regions
Asas pembentukan pelan strategik|Basis of the strategic plan
Kerangka RFN: Strategi Pembangunan Serakan Tertumpu|NPP framework: Concentrated Dispersal Development Strategy
Keadaan Fizikal|Physical conditions
Zon-zon Pembangunan|Development zones
Hierarki Pusat Pertumbuhan|Growth centre hierarchy
Rangkaian Perhubungan|Connectivity networks
Lima komponen utama pelan|Five main plan components
Guna Tanah Utama|Major land uses
Pusat Pertumbuhan Ekonomi|Economic growth centres
Pengangkutan dan Perhubungan|Transport and connectivity
Infrastruktur dan Utiliti|Infrastructure and utilities
Rujuk perincian seksyen 6.4 dalam dokumen.|See section 6.4 of the document for details.
Tiga peringkat organisasi perancangan|Three levels of planning organisation
Persekutuan|Federal
Negeri|State
Tempatan|Local
MPFN, MNKT dan MTN.|MPFN, MNKT and MTN.
MMKN, JPNS, PLANMalaysia Selangor serta jabatan dan agensi pelaksana.|MMKN, JPNS, PLANMalaysia Selangor and implementing departments and agencies.
Pihak Berkuasa Tempatan (PBT) dan Pejabat Daerah dan Tanah (PDT).|Local authorities (PBT) and district and land offices (PDT).
Urus tadbir perancangan cekap dan pintar|Efficient and smart planning governance
Amalan mesra pelabur & Ease of Doing Business|Investor-friendly practices & Ease of Doing Business
SPEED Selangor menyelaras prosedur pembangunan dan meningkatkan kecekapan urusan.|SPEED Selangor coordinates development procedures and improves efficiency.
Pengumpulan data bersepadu|Integrated data collection
Analisis pintar|Intelligent analysis
Perancangan berasaskan bukti|Evidence-based planning
Pemantauan dan penilaian|Monitoring and evaluation
Tiga komponen pemantauan|Three monitoring components
Pencapaian|Achievement
Pengukuran indikator, sasaran dan unjuran pembangunan.|Measure indicators, targets and development projections.
Pematuhan|Compliance
Pematuhan dasar, cadangan dan Pelan Strategik Guna Tanah melalui SISMAPS.|Compliance with policies, proposals and the Strategic Land Use Plan through SISMAPS.
Pengawalan & penguatkuasaan|Control & enforcement
Kawalan cadangan RS oleh PBT, LUAS, JAS dan agensi berkaitan.|Control of plan proposals by local authorities, LUAS, JAS and relevant agencies.
Pelan kesesuaian dan halangan pembangunan|Development suitability and constraints plan
Jawatankuasa pelaksanaan dan pemantauan|Implementation and Monitoring Committee
Inisiatif (ringkasan WARTA)|Initiatives (Gazette summary)
Hala tuju strategik|Strategic directions
Dokumen WARTA & Video|Gazette Document & Video
Muka depan dokumen RS Negeri Selangor 2035 (Pengubahan)|Cover of the Selangor State Structure Plan 2035 (Amendment)
WARTA No. 1000, 19 Mac 2026 · 473 halaman.|Gazette No. 1000, 19 March 2026 · 473 pages.
Video daripada Google Drive|Video from Google Drive
Jika video tidak dimainkan,|If the video does not play,
buka melalui Google Drive ↗|open via Google Drive ↗
Nota semakan jumlah inisiatif|Initiative count verification note
Ringkasan rasmi di halaman PDF 120–121 menetapkan|The official summary on PDF pages 120–121 establishes
534 inisiatif|534 initiatives
: Teras 1 (78), Teras 2 (281) dan Teras 3 (175). Pecahan status: 280 kekal, 115 pindaan, 139 baharu.|: Pillar 1 (78), Pillar 2 (281) and Pillar 3 (175). Status breakdown: 280 retained, 115 amended, 139 new.
Ekstraksi automatik jadual di Hab Dasar menghasilkan 536 rekod kod: 78 BM, 281 MP dan 177 MM selepas menggabungkan sambungan MP8 P7. Dua rekod perbezaan pada Teras 3 tidak dipadam tanpa pengesahan daripada dokumen asal atau penerbit. Jumlah ringkasan WARTA tidak diubah.|Automated extraction in the Policy Hub found 536 coded records: 78 BM, 281 MP and 177 MM after merging the continuation of MP8 P7. The two additional Pillar 3 records are retained pending verification from the source document or publisher. The Gazette summary total is unchanged.
Lihat halaman ringkasan WARTA →|View Gazette summary page →
Lokasi titik merupakan indikatif, bukan sempadan wilayah rasmi. Rujuk BM1 P7 (PDF hlm. 132) dan Bab 6 (PDF hlm. 442) untuk perincian.|Points are indicative, not official regional boundaries. See BM1 P7 (PDF p. 132) and Chapter 6 (PDF p. 442) for details.
Peta empat wilayah pembangunan ekonomi|Map of four economic development regions
Kuala Langat dan Sepang|Kuala Langat and Sepang
Sungai Klang|Klang River
Titik lokasi indikatif|Indicative location point
Peta interaktif tidak dapat dimuatkan. Rujuk pelan strategik rasmi di atas.|The interactive map could not load. See the official strategic plan above.
7 Bab. Terokai senarai bab.|7 chapters. Explore the chapter list.
3 Teras Pembangunan: Teras 1, Ekonomi dan Digital; Teras 2, Mampan dan KSAS; Teras 3, Berdaya Huni.|3 development pillars: Pillar 1, Economy and Digital; Pillar 2, Sustainability and ESA; Pillar 3, Liveability.
17 Hala Tuju Strategik: Teras 1, 5; Teras 2, 6; Teras 3, 6. Graf kumulatif 0, 5, 11, 17.|17 strategic directions: Pillar 1, 5; Pillar 2, 6; Pillar 3, 6. Cumulative chart 0, 5, 11, 17.
73 Dasar. Teras 1: 11, 15%; Teras 2: 36, 49%; Teras 3: 26, 36%.|73 policies. Pillar 1: 11, 15%; Pillar 2: 36, 49%; Pillar 3: 26, 36%.
534 Inisiatif Pelaksanaan. Teras 1: 78; Teras 2: 281; Teras 3: 175, mengikut ringkasan WARTA.|534 implementation initiatives. Pillar 1: 78; Pillar 2: 281; Pillar 3: 175, according to the Gazette summary.
Jata Negara, Jata Selangor dan logo PLANMalaysia Selangor|Malaysia and Selangor coats of arms and PLANMalaysia Selangor logo
Cari dalam StoryMap...|Search the StoryMap...
Hasil carian|Search results
Tutup carian|Close search
Mula Teroka RSN 2035|Explore the 2035 Structure Plan
Lihat Peta Interaktif GIS|View interactive GIS map
Peta interaktif Selangor|Selangor interactive map
Buka peta interaktif|Open interactive map
Sembilan daerah Selangor|Nine districts of Selangor
DAERAH NEGERI SELANGOR|DISTRICTS OF SELANGOR
Pilih daerah untuk meneroka peta|Choose a district to explore the map
Klik untuk lihat daerah ini|Click to view this district
Skrol untuk terokai 7 bab|Scroll to explore all 7 chapters
Dua belas PBT Selangor|Twelve local authorities of Selangor
12 PBT|12 Local authorities
Klik kawasan untuk melihat nama PBT|Select an area to view its local authority name
Sempadan PBT dipermudah untuk paparan web.|Local authority boundaries simplified for web display.
Maklumat dan navigasi footer|Footer information and navigation
Jata Negara dan Jata Selangor|Malaysia and Selangor coats of arms
Dasar & inisiatif pelaksanaan|Policies & implementation initiatives
Hubungi kami|Contact us
Menara PPNS, Tingkat 2–4 & 9|PPNS Tower, Levels 2–4 & 9
Navigasi utama|Main navigation
Kembali ke halaman utama|Return to home
Video rujukan|Reference video
Video dan tujuh bab RSN Selangor|Video and seven chapters of the Selangor Structure Plan
Pilih video atau bab|Choose a video or chapter
Pilih video atau Bab 01 hingga 07|Choose the video or Chapters 01 to 07
VIDEO|VIDEO
VIDEO PENGENALAN|INTRODUCTION VIDEO
Video RSN 2035|2035 Structure Plan video
Video RSN Selangor 2035|Selangor Structure Plan 2035 video
Tonton video RSN Selangor 2035|Watch the Selangor Structure Plan 2035 video
Video pengenalan sebelum Bab 01|Introduction video before Chapter 01
Terus ke Bab 01|Continue to Chapter 01
Panduan penerokaan RSN|Structure Plan exploration guide
Selepas menonton video|After watching the video
Terokai perincian perancangan negeri, daripada asas penyediaan hingga pelaksanaan dan pemantauan, melalui tujuh bab di bawah.|Explore the details of state planning, from its foundations to implementation and monitoring, through the seven chapters below.
Saksikan video Rancangan Struktur Negeri Selangor 2035 (Pengubahan) sebagai pengenalan sebelum meneroka tujuh bab utama.|Watch the Selangor State Structure Plan 2035 (Amendment) video as an introduction to its seven main chapters.
Kenali hala tuju pembangunan negeri dan konteks perancangan secara visual.|Discover the state's development direction and planning context visually.
Video RS Negeri Selangor 2035 (Pengubahan)|Selangor State Structure Plan 2035 (Amendment) video
Bab utama|Main chapters
Halaman StoryMap|StoryMap pages
Tonton video|Watch video
Jika video tidak dimainkan,|If the video does not play,
buka melalui Google Drive ↗|open in Google Drive ↗
Tonton video penuh|Watch full video
Pratonton tanpa bunyi · Video RSN 2035|Muted preview · 2035 Structure Plan video
Buka di Google Drive|Open in Google Drive
Keluar paparan penuh|Exit full view
`.trim();
const dict=new Map(pairs.split('\n').filter(Boolean).map(row=>row.split('|')));
function tr(value){
 if(!en||!value)return value;
 const text=String(value),s=text.trim().replace(/\s+/g,' ');
 if(dict.has(s))return text.replace(text.trim(),dict.get(s));
 // Do not partially translate authoritative long source passages.
 if(s.length>200)return value;
 if(s.startsWith('Sumber: WARTA RS Negeri Selangor 2035 (Pengubahan), PDF hlm. ')){
 const m=s.match(/^Sumber: WARTA RS Negeri Selangor 2035 \(Pengubahan\), PDF hlm\. (.*?)\.\s*(.*)$/);if(m)return 'Source: Selangor State Structure Plan 2035 (Amendment) Gazette, PDF p. '+m[1]+'. '+tr(m[2]);
 }
 let r=s.replace(/\bBAB (\d+)\b/g,'CHAPTER $1').replace(/\bBab (\d+)\b/g,'Chapter $1').replace(/\b(\d+) HALAMAN\b/g,'$1 PAGES').replace(/\b(\d+) Bab\b/g,'$1 Chapters').replace(/\bHalaman (\d+)/g,'Page $1').replace(/\b(\d+) daripada (\d+)\b/g,'$1 of $2').replace(/\b(\d+) topik\b/g,'$1 topics').replace(/\b(\d+) dasar sepadan\b/g,'$1 matching policies').replace(/\b(\d+) rekod inisiatif\b/g,'$1 initiative records').replace(/\bTeras (\d+)/g,'Pillar $1').replace(/\bHala Tuju (\d+)/g,'Direction $1').replace(/\bPeringkat (\d+)/g,'Stage $1').replace(/\bJadual (\d+)/g,'Table $1').replace(/\bRajah (\d+)/g,'Figure $1').replace(/\bWARTA · Seksyen\b/g,'GAZETTE · Section').replace(/PDF hlm\./g,'PDF p.').replace(/\bSumber: WARTA RS Negeri Selangor 2035 \(Pengubahan\),/g,'Source: Selangor State Structure Plan 2035 (Amendment) Gazette,').replace(/\b\d+(?:\.\d+)? juta\b/g,m=>m.replace('juta','million')).replace(/\bAkta 172\b/g,'Act 172').replace(/\b5 tahun\b/g,'5 years').replace(/\bTeras (\d+) · Status inisiatif\b/g,'Pillar $1 · Initiative status').replace(/^Pillar (\d+) · Status inisiatif$/,'Pillar $1 · Initiative status').replace(/^Teroka Chapter /,'Explore Chapter ').replace(/^Terokai dasar Pillar /,'Explore policies in Pillar ').replace(/^Lompat ke Chapter /,'Jump to Chapter ').replace(/^Subtopik Chapter /,'Chapter topics ').replace(/^Sebelum · Chapter /,'Previous · Chapter ').replace(/^Seterusnya · Chapter /,'Next · Chapter ').replace(/^Asas strategik /,'Strategic principle ').replace(/^Contoh: /,'Example: ').replace(/^Example: pemantauan$/,'Example: monitoring').replace(/(\d+) Hala Tuju\b/g,'$1 Directions').replace(/(\d+) Dasar\b/g,'$1 Policies').replace(/(\d+) Inisiatif\b/g,'$1 Initiatives').replace(/rekod inisiatif daripada jadual/g,'initiative records from tables').replace(/initiative records daripada jadual/g,'initiative records from tables').replace(/ · Dasar$/,' · Policies').replace(/^Daerah /,'District: ').replace(/^Visual Chapter /,'Chapter visual ').replace(/^Lihat visual Chapter (.+) dalam paparan penuh$/,'View Chapter $1 in full view').replace(/ · Ringkasan semua topik$/,' · Summary of all topics').replace(/ · Halaman /,' · Page ').replace(/^\s*Selangor State Structure Plan/,'Selangor State Structure Plan');
 return text.replace(text.trim(),r);
}
function localise(root){
 if(!en||!root)return;
 if(root.nodeType===Node.TEXT_NODE){
  if(root.parentElement?.closest('script,style,pre.page-text,[data-original-language],.initiative > p'))return;
  if(root.parentElement?.matches('.agency-grid div'))return;
  const original=root.nodeValue,translated=tr(original);if(translated!==original)root.nodeValue=translated;
  return;
 }
 if(root.nodeType!==Node.ELEMENT_NODE&&root.nodeType!==Node.DOCUMENT_NODE)return;
 if(root.nodeType===Node.ELEMENT_NODE&&root.closest('script,style,pre.page-text,[data-original-language]'))return;
 if(root.nodeType===Node.ELEMENT_NODE)for(const attr of ['aria-label','aria-roledescription','alt','placeholder','title']){const v=root.getAttribute(attr);if(v){const t=tr(v);if(t!==v)root.setAttribute(attr,t)}}
 for(const child of Array.from(root.childNodes))localise(child);
}
window.RSNSLang={
 en,tr,
 apply(chapters,pages,insights,pillars,maps,projects,policies){
  if(!en)return;
  chapters.forEach((c,i)=>{const a=chapterEN[i];if(!a)return;[c.title,c.short,c.intro]=a;c.topics.forEach((t,j)=>{const x=topicEN[i][j];if(x){t[1]=x[0];t[2]=x[1]}});pages[c.n].forEach((p,j)=>p[1]=pageEN[i][j]);const f=focusEN[i];insights[c.n].overview=f[0][0];insights[c.n].meaning=f[0][1];insights[c.n].focus.forEach((q,j)=>{const a=f[j+1];if(!a)return;[q[0],q[1],q[2]]=a;q[3].forEach((m,k)=>{m[0]=tr(m[0]);if(m[0]==='Bandar')m[0]='Urban';if(m[0]==='Separa bandar')m[0]='Semi-urban';m[1]=a[k+3]||m[1]})});});
  pillars.forEach((p,i)=>{p.title=pillarEN[i][0];p.directions.forEach((d,j)=>d[2]=pillarEN[i][j+1])});
  maps.forEach((m,i)=>{m.title=mapEN[i];m.ref=tr(m.ref)});
  projects.forEach((p,i)=>{[p[1],p[2],p[3]]=projectEN[i]});
  policies.forEach((p,i)=>{if(policyEN[i]){p.originalTitle=p.title;p.title=policyEN[i]}});
 },
 start(){
  document.querySelectorAll('[data-language]').forEach(b=>{const selected=b.dataset.language===(en?'en':'ms');b.setAttribute('aria-pressed',String(selected));b.addEventListener('click',()=>{if(selected)return;const url=new URL(location.href);if(b.dataset.language==='en')url.searchParams.set('lang','en');else url.searchParams.delete('lang');location.assign(url.href)})});
  if(!en)return;
  localise(document.body);document.title=tr(document.title).replace('RS Negeri Selangor 2035 (Pengubahan)','Selangor State Structure Plan 2035 (Amendment)').replace('RS Negeri Selangor 2035','Selangor State Structure Plan 2035').replace(/^Bab /,'Chapter ').replace('Dokumen & Video','Documents & Video');
  const observer=new MutationObserver(records=>{for(const r of records){if(r.type==='characterData')localise(r.target);else if(r.type==='attributes')localise(r.target);else for(const node of r.addedNodes)localise(node);}if(document.title.includes('RS Negeri Selangor 2035'))document.title=document.title.replace('RS Negeri Selangor 2035 (Pengubahan)','Selangor State Structure Plan 2035 (Amendment)').replace('RS Negeri Selangor 2035','Selangor State Structure Plan 2035').replace(/^Bab /,'Chapter ').replace('Dokumen & Video','Documents & Video');});
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','aria-roledescription','placeholder','title','alt']});
 }
};
})();
