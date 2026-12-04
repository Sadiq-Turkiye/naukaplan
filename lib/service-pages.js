/** Long-form content for the individual service pages.
 *
 *  Keyed by the discipline `slug` in lib/disciplines.js. A discipline only gets
 *  its own page once it appears here — the Services list links to /contact/ for
 *  the ones that do not, so there are never links to pages that do not exist.
 *
 *  Copy taken from the approved design mockups.
 */

export const SERVICE_PAGES = {
  'building-physics': {
    eyebrow: 'Building performance engineering',
    title: ['Design buildings that perform ', 'in the real world.'],
    lede: 'We evaluate wind, thermal comfort, air quality, daylight, smoke and fire behaviour to help teams create safer, healthier and more resilient environments.',
    tags: 'Urban microclimate. Comfort. Ventilation. Fire. Daylight.',
    cubeLabel: 'Building physics',
    overview: {
      statement: 'Evidence-led performance from the city scale to the occupied zone.',
      items: [
        ['wind', 'Outdoor comfort', 'Wind safety, thermal microclimate and public-realm performance.'],
        ['air', 'Healthy interiors', 'Air quality, ventilation, thermal comfort and local draught analysis.'],
        ['sun', 'Solar performance', 'Glare, overshadowing and daylight-informed design decisions.'],
        ['fire', 'Life safety', 'Smoke, pressurisation and fire-protection performance assessment.'],
      ],
    },
    whatWeDo: 'Our work connects architectural intent with environmental physics, using CAD, CFD, zone models and fire modelling to resolve risks before they reach site or operation.',
    capabilities: [
      ['cube', 'CAD & simulation models', 'Purpose-built models for wind-tunnel studies, CFD and performance assessment.', ['Wind-tunnel model preparation', 'CFD geometry and domain development', 'Scenario and design-option management']],
      ['city', 'Urban environment', 'Assessment of pedestrian-level conditions and the interaction between buildings and climate.', ['Pedestrian wind comfort and safety', 'Outdoor thermal microclimate', 'Air dispersion, ventilation, glare and overshadowing']],
      ['room', 'Enclosed environments', 'Performance studies for occupied, specialist and semi-enclosed spaces.', ['Thermal comfort and localised draught', 'Air quality and ventilation performance', 'Clean-room modelling']],
      ['layers', 'Zone-model assessment', 'Whole-building and multi-zone analysis for pressure and smoke movement.', ['Stack and chimney effect', 'Emergency pressurisation', 'Natural and mechanical airflow pathways']],
      ['fire', 'Fire & smoke modelling', 'Engineering assessment of ventilation and protection systems under fire conditions.', ['Mechanical ventilation assessment', 'Smoke movement and extraction', 'Passive and active protection-device assessment']],
      ['check', 'Design guidance', 'Clear recommendations that connect modelling outcomes to practical architectural and MEP decisions.', ['Mitigation and geometry changes', 'Performance criteria and design limits', 'Evidence for coordination and approvals']],
    ],
    approach: [
      ['frame', 'Frame', 'Define the urban, climate, risk criteria and design questions.'],
      ['cube', 'Model', 'Build the urban, building or zone representation.'],
      ['flow', 'Simulate', 'Test relevant weather, operation and emergency scenarios.'],
      ['check', 'Interpret', 'Translate results into comfort, safety and performance insight.'],
      ['chart', 'Improve', 'Develop practical changes and verify the preferred design.'],
    ],
    value: [
      ['WIND', 'High-rise developments', 'Wind, stack effect, façade and public-realm performance.'],
      ['AIR', 'Transport & public spaces', 'Comfort, ventilation, smoke movement and crowd environments.'],
      ['SUN', 'Data centres & clean rooms', 'Air distribution, contamination control and thermal resilience.'],
      ['FIRE', 'Industrial buildings', 'Ventilation, dispersion, heat and fire-safety performance.'],
    ],
    deliverables: [
      ['chart', 'Comfort maps', 'Wind, thermal and occupied-zone performance.'],
      ['sun', 'Solar studies', 'Glare, daylight and overshadowing evidence.'],
      ['air', 'Ventilation strategy', 'Airflow paths, rates and improvement actions.'],
      ['fire', 'Fire model report', 'Smoke, pressure and protection performance.'],
      ['doc', 'Design guidance', 'Clear mitigation measures and performance criteria.'],
    ],
    related: ['cfd', 'green-data-centres', 'plant-engineering'],
    ctaTitle: 'Let’s create environments that are comfortable, safe and resilient.',
  },

  cfd: {
    eyebrow: 'Computational fluid dynamics',
    title: ['See the flow. ', 'Improve the system.'],
    lede: 'High-fidelity simulations reveal how fluids, heat, particles and pressure behave — so design decisions can be made earlier, faster and with greater confidence.',
    tags: 'Automotive. Process. Marine. Thermal. Multiphase.',
    cubeLabel: 'CFD simulations',
    overview: {
      statement: 'Simulation that turns complex physics into clear decisions.',
      items: [
        ['eye', 'Physics made visible', 'Flow fields, heat transfer and pressure behaviour translated into actionable insight.'],
        ['target', 'Design optimisation', 'Systematic comparison of geometry, operating conditions and design alternatives.'],
        ['check', 'Validation focused', 'Mesh, boundary-condition and result checks matched to the engineering question.'],
        ['chart', 'Measurable outcomes', 'Lower drag, pressure loss and risk; improved cooling, distribution and efficiency.'],
      ],
    },
    whatWeDo: 'We combine robust modelling, appropriate numerical methods and engineering interpretation to diagnose problems, compare concepts and optimise performance before costly physical changes are made.',
    capabilities: [
      ['car', 'Automotive aerodynamics', 'External and internal flow analysis for performance, stability, cooling and acoustic development.', ['Drag, lift and downforce distribution', 'Intake, exhaust, turbo and intercooler flow', 'Heat management and aeroacoustics']],
      ['plant', 'Process engineering', 'Flow and heat-transfer analysis for process equipment, piping and production systems.', ['Pressure-loss and energy optimisation', 'Multiphase and particle-laden flow', 'Troubleshooting and uniform-flow distribution']],
      ['ship', 'Marine hydrodynamics', 'Numerical analysis of resistance, propulsion and flow interaction around vessels.', ['Friction, form and wave resistance', 'Wake distribution and propeller interaction', 'Free-surface flow and propulsion parameters']],
      ['air', 'Ventilation & comfort', 'Air movement, duct performance and wind-comfort analysis for enclosed and open environments.', ['Ventilation ducts and pressure balance', 'Open-deck and vessel comfort', 'Local velocity and recirculation assessment']],
      ['thermo', 'Thermal management', 'Coupled airflow and heat-transfer simulations to control temperatures and improve durability.', ['Conjugate heat transfer', 'Cooling performance and hotspots', 'Thermal design alternatives']],
      ['wave', 'Noise & transient effects', 'Advanced studies for unsteady flow, pressure fluctuations and flow-induced noise.', ['Transient operating conditions', 'Propeller-induced noise mechanisms', 'Aeroacoustic source identification']],
    ],
    approach: [
      ['frame', 'Define', 'Set the engineering question, targets and validation criteria.'],
      ['cube', 'Model', 'Prepare geometry, physics, materials and boundary conditions.'],
      ['layers', 'Mesh', 'Build and test a mesh appropriate to the dominant flow features.'],
      ['check', 'Solve', 'Run stable, traceable simulations and interrogate the physics.'],
      ['chart', 'Validate & optimise', 'Compare against evidence and improve the design iteratively.'],
    ],
    value: [
      ['Cd', 'Vehicle aerodynamics', 'Drag, cooling, downforce, underbody and thermal development.'],
      ['ΔP', 'Process equipment', 'Mixing, distribution, pressure loss and multiphase behaviour.'],
      ['Nu', 'Ship performance', 'Resistance, wake, propeller interaction and deck comfort.'],
      ['Cp', 'Ventilation systems', 'Ducts, enclosures, thermal control and contaminant transport.'],
    ],
    deliverables: [
      ['cube', 'Simulation model', 'Geometry, domain and physics definition.'],
      ['layers', 'Mesh evidence', 'Quality, sensitivity and independence checks.'],
      ['chart', 'Engineering results', 'Forces, losses, temperatures and flow structures.'],
      ['compare', 'Option comparison', 'Clear design trade-offs and ranked alternatives.'],
      ['doc', 'Technical report', 'Assumptions, validation, findings and recommendations.'],
    ],
    related: ['building-physics', 'marine', 'plant-engineering'],
    ctaTitle: 'Let’s make the invisible behaviour of your system measurable.',
  },

  marine: {
    eyebrow: 'Marine engineering & hydrodynamics',
    title: ['Engineer safer, cleaner and ', 'more efficient vessels.'],
    lede: 'Advanced hydrodynamic and aerodynamic analysis helps optimise hulls, propulsion, offshore systems and onboard environments across the vessel lifecycle.',
    tags: 'Resistance. Propulsion. Cavitation. Mooring. Sloshing.',
    cubeLabel: 'Marine',
    overview: {
      statement: 'Performance insight from calm water to complex operating conditions.',
      items: [
        ['ship', 'Efficient propulsion', 'Resistance, power and wake analysis for lower fuel use and emissions.'],
        ['target', 'Cavitation control', 'Prediction of damaging cavitation zones and propeller interaction.'],
        ['wave', 'Dynamic response', 'Mooring, riser and sloshing behaviour under waves and current.'],
        ['check', 'Operational safety', 'Deck comfort and superstructure aerodynamics in realistic winds.'],
      ],
    },
    whatWeDo: 'We use simulation and engineering analysis to predict vessel behaviour, reduce power demand, manage dynamic loads and improve safety for ships and offshore assets.',
    capabilities: [
      ['ship', 'Resistance & propulsion', 'Hydrodynamic simulation to predict ship resistance, power demand and propulsion performance.', ['Friction, form and wave resistance', 'Effective wake and thrust deduction', 'Relative rotative efficiency and power prediction']],
      ['cube', 'Hull-form optimisation', 'Iterative geometry development to improve hydrodynamic efficiency without losing practical constraints.', ['Bow and stern refinement', 'Appendage-resistance assessment', 'Comparative design studies']],
      ['target', 'Propeller cavitation', 'Prediction of pressure fields and cavitation risk around propellers and interacting hull geometry.', ['Cavitation-zone identification', 'Hull/propeller interaction', 'Noise and durability implications']],
      ['anchor', 'Mooring & riser simulations', 'Dynamic response assessment under combined environmental loading.', ['Wave and current loading', 'Line tension and motion response', 'Configuration and safety evaluation']],
      ['thermo', 'Sloshing analysis', 'Fluid-motion and load prediction for tanks during vessel operation.', ['Free-surface behaviour', 'Impact loads and resonance', 'Tank geometry and filling scenarios']],
      ['air', 'Vessel aerodynamics', 'Airflow studies around decks and superstructures for comfort, stability and efficiency.', ['Pedestrian wind comfort on deck', 'Aerodynamic drag and strong-wind stability', 'Bridge, funnel and ventilation optimisation']],
    ],
    approach: [
      ['frame', 'Define', 'Set operating profile, loading, sea states and performance targets.'],
      ['cube', 'Model', 'Prepare hull, appendage, propeller or offshore-system geometry.'],
      ['flow', 'Simulate', 'Resolve hydrodynamic, aerodynamic and dynamic behaviour.'],
      ['compare', 'Compare', 'Evaluate alternatives against power, safety and operability criteria.'],
      ['chart', 'Optimise', 'Refine the design and document verified recommendations.'],
    ],
    value: [
      ['RT', 'Commercial vessels', 'Efficiency and propulsion development for cargo and service fleets.'],
      ['nD', 'Offshore systems', 'Mooring, risers, loads and operability under environmental conditions.'],
      ['WAKE', 'Passenger & cruise', 'Deck comfort, superstructure aerodynamics and onboard safety.'],
      ['MOTION', 'Special craft', 'Hydrodynamic development for naval, research and high-performance vessels.'],
    ],
    deliverables: [
      ['chart', 'Resistance curves', 'Speed, power and component breakdown.'],
      ['target', 'Propulsion assessment', 'Wake, thrust deduction and efficiency.'],
      ['eye', 'Flow visualisation', 'Surface pressure, wave and wake fields.'],
      ['wave', 'Dynamic response', 'Mooring, riser and sloshing results.'],
      ['doc', 'Design report', 'Assumptions, comparisons and optimisation actions.'],
    ],
    related: ['cfd', 'plant-engineering', 'power-to-x'],
    ctaTitle: 'Let’s improve vessel performance before it reaches the water.',
  },

  'plant-engineering': {
    eyebrow: 'Process & industrial engineering',
    title: ['Design plants that perform. ', 'From concept to operation.'],
    lede: 'Integrated process, mechanical, piping, electrical and control engineering turns complex requirements into safe, efficient and buildable industrial facilities.',
    tags: 'Process. Mechanical. Piping. Electrical. Controls. Safety.',
    cubeLabel: 'Plant engineering',
    overview: {
      statement: 'One coordinated engineering system from design basis to operational readiness.',
      items: [
        ['plant', 'Process integration', 'Process conditions, equipment and utilities developed as one operating system.'],
        ['chart', 'Efficient utilities', 'Energy, water, steam and compressed-air demand designed around real loads.'],
        ['check', 'Safer operation', 'Hazards, maintainability and operational needs embedded from the start.'],
        ['layers', 'Buildable delivery', 'Clear interfaces, coordinated layouts and practical installation information.'],
      ],
    },
    whatWeDo: 'We connect process intent with detailed multidisciplinary engineering, coordinating equipment, utilities, layouts, controls and technical documentation into a coherent delivery package.',
    capabilities: [
      ['plant', 'Process & utility systems', 'Process definition and utility engineering built around capacity, quality and operating requirements.', ['Design basis and process calculations', 'Mass and energy balances', 'Utility generation and distribution']],
      ['cube', 'Mechanical equipment', 'Engineering and specification of static, rotating and packaged equipment.', ['Equipment sizing and datasheets', 'Vendor technical evaluation', 'Mechanical integration and maintainability']],
      ['flow', 'Piping engineering', 'Safe and coordinated piping systems for process, utility and offsite services.', ['Piping classes and specifications', 'Hydraulic and flexibility assessment', 'Routing, supports and 3D coordination']],
      ['chart', 'Electrical & instrumentation', 'Power, measurement and control systems matched to operational priorities.', ['Load lists and distribution philosophy', 'Instrumentation and control narratives', 'Cable, earthing and hazardous-area coordination']],
      ['check', 'Safety & reliability', 'Practical risk reduction and operability input throughout design development.', ['HAZID and HAZOP support', 'Safeguarding and relief-system coordination', 'Maintainability and access reviews']],
      ['doc', 'Project delivery', 'Disciplined information management from early definition through construction support.', ['Design schedules and document control', 'Package and vendor coordination', 'Site queries and commissioning support']],
    ],
    approach: [
      ['target', 'Define', 'Confirm capacity, feedstocks, products, constraints and success criteria.'],
      ['eye', 'Develop', 'Establish the process, utilities and major equipment configuration.'],
      ['layers', 'Coordinate', 'Integrate disciplines, vendors, interfaces and the plant layout.'],
      ['check', 'Verify', 'Review safety, operability, constructability and technical compliance.'],
      ['chart', 'Deliver', 'Issue controlled engineering packages and support implementation.'],
    ],
    value: [
      ['PROC', 'Process plants', 'Coordinated production systems from feed preparation to finished product.'],
      ['UTIL', 'Utilities & offsites', 'Reliable energy, water and service infrastructure sized for demand.'],
      ['REVAMP', 'Brownfield upgrades', 'Practical modifications planned around live operations and constraints.'],
      ['OPS', 'Operational improvement', 'Capacity, efficiency, reliability and maintainability improvements.'],
    ],
    deliverables: [
      ['doc', 'Design basis', 'Capacity, standards, assumptions and operating philosophy.'],
      ['flow', 'Process documentation', 'Calculations, balances, PFDs and P&IDs.'],
      ['cube', 'Equipment package', 'Datasheets, specifications and technical evaluations.'],
      ['layers', 'Plant layout', 'Plot plans, 3D coordination and routing information.'],
      ['check', 'Delivery package', 'Issued drawings, schedules, reports and implementation support.'],
    ],
    related: ['power-to-x', 'cfd', 'green-data-centres'],
    ctaTitle: 'Let’s turn your process requirements into a safer, smarter plant.',
  },

  'green-data-centres': {
    eyebrow: 'Sustainable digital infrastructure',
    title: ['Make digital infrastructure ', 'efficient, resilient and low-carbon.'],
    lede: 'Integrated energy, electrical, cooling and site advisory helps data centres reduce resource demand while maintaining the reliability required for critical digital workloads.',
    tags: 'Energy. Cooling. Electrical. Site. Carbon. Resilience.',
    cubeLabel: 'Green data centre advisory',
    overview: {
      statement: 'A whole-system approach to data-centre sustainability.',
      items: [
        ['chart', 'Energy strategy', 'Load analysis, renewable integration and energy-saving scenarios.'],
        ['air', 'Cooling efficiency', 'Air, liquid and free-cooling concepts tailored to density and climate.'],
        ['server', 'Operational resilience', 'Electrical and thermal systems assessed as one critical environment.'],
        ['layers', 'Lifecycle carbon', 'Reduction roadmaps spanning energy, structures, materials and operation.'],
      ],
    },
    whatWeDo: 'We connect utility strategy, electrical losses, cooling architecture, heat recovery, site planning and lifecycle carbon to reveal the most practical route to better performance.',
    capabilities: [
      ['chart', 'Energy & electrical', 'Infrastructure planning and optimisation from grid interface to critical-power systems.', ['Load analysis and energy-saving scenarios', 'Renewable energy and smart-grid integration', 'UPS and generation efficiency and electrical-loss mitigation']],
      ['air', 'Mechanical & cooling', 'Efficient cooling architectures designed around climate, density, resilience and future loads.', ['Free cooling and hot/cold aisle design', 'HVAC and liquid-cooling systems', 'Heat maps, airflow and waste-heat recovery']],
      ['layers', 'Carbon reduction', 'Evidence-based pathways to reduce operational and embodied carbon.', ['Carbon-footprint analysis', 'Reduction scenarios and energy-efficiency consultancy', 'Lifecycle assessment and reporting']],
      ['frame', 'Site & land development', 'Sustainable site planning that aligns utilities, access, water and long-term expansion.', ['Site evaluation and sustainable grading', 'Stormwater, utilities and underground works', 'Access and transportation planning']],
      ['city', 'Structural sustainability', 'Resilient structural concepts and material strategies for critical facilities.', ['Foundations and resilient site structures', 'Material selection and recycling', 'Lifecycle assessment of structures']],
      ['doc', 'Integrated advisory', 'Multidisciplinary coordination that converts targets into an implementable programme.', ['Option assessment and masterplanning', 'Phasing, interfaces and risk management', 'Performance roadmap and implementation support']],
    ],
    approach: [
      ['target', 'Baseline', 'Map loads, climate, systems, constraints and performance data.'],
      ['eye', 'Diagnose', 'Identify energy, cooling, electrical and site inefficiencies.'],
      ['layers', 'Model', 'Compare scenarios for capacity, resilience, carbon and cost.'],
      ['check', 'Plan', 'Create an integrated technical and implementation roadmap.'],
      ['chart', 'Verify', 'Track performance and refine the strategy as demand evolves.'],
    ],
    value: [
      ['PUE', 'Hyperscale campuses', 'Utility, site, cooling and energy strategies for large developments.'],
      ['COOL', 'Colocation facilities', 'Efficiency and resilience across varied customer loads.'],
      ['GRID', 'AI & HPC environments', 'High-density cooling and power planning for accelerated compute.'],
      ['LCA', 'Edge data centres', 'Compact, resilient and efficient infrastructure for distributed demand.'],
    ],
    deliverables: [
      ['chart', 'Energy model', 'Load, loss, savings and renewable-energy scenarios.'],
      ['air', 'Cooling concept', 'Air or liquid cooling, zoning and heat-recovery basis.'],
      ['frame', 'Site strategy', 'Utilities, grading, access, stormwater and expansion.'],
      ['layers', 'Carbon roadmap', 'Operational and embodied-carbon reduction actions.'],
      ['doc', 'Implementation plan', 'Priorities, phasing, risks and performance indicators.'],
    ],
    related: ['building-physics', 'cfd', 'plant-engineering'],
    ctaTitle: 'Let’s design a more sustainable foundation for digital growth.',
  },
};

export const SERVICE_PAGE_SLUGS = Object.keys(SERVICE_PAGES);
