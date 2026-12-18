-- Seed CBSE Class 10 (2026-27)
insert into public.syllabus_items (academic_year, subject_code, subject_name, chapter_number, title, blueprint_tag, weightage_marks, lab_route, exam_route, sort_order)
values
  ('2026-2027', 'MATH_041', 'MATH_041', 1, 'Real Numbers', 'HCF/LCM, Fundamental Theorem of Arithmetic, Irrationality proofs', 6, '/modules/math-ch01-real-numbers', '/exam/math-ch01-real-numbers', 1),
  ('2026-2027', 'MATH_041', 'MATH_041', 2, 'Polynomials', 'Zeroes of quadratic polynomial, sum & product of zeroes', 4, '/modules/math-ch02-polynomials', '/exam/math-ch02-polynomials', 2),
  ('2026-2027', 'MATH_241', 'MATH_241', 3, 'Pair of Linear Equations in Two Variables', 'Graphical consistency, substitution & elimination', 5, '/modules/math-basic-ch03-linear-equations', '/exam/math-basic-ch03-linear-equations', 3),
  ('2026-2027', 'MATH_041', 'MATH_041', 4, 'Quadratic Equations', 'Factorisation, quadratic formula, discriminant D = bÂ² - 4ac', 6, '/modules/math-ch04-quadratic-equations', '/exam/math-ch04-quadratic-equations', 4),
  ('2026-2027', 'MATH_041', 'MATH_041', 5, 'Arithmetic Progressions', 'nth term, sum of n terms, word problems', 5, '/modules/math-ch05-arithmetic-progressions', '/exam/math-ch05-arithmetic-progressions', 5),
  ('2026-2027', 'MATH_041', 'MATH_041', 6, 'Triangles', 'BPT (Thales), similarity criteria (AAA, SAS, SSS)', 6, '/modules/math-ch06-triangles', '/exam/math-ch06-triangles', 6),
  ('2026-2027', 'MATH_041', 'MATH_041', 7, 'Coordinate Geometry', 'Distance formula, section formula (internal)', 6, '/modules/math-ch07-coordinate-geometry', '/exam/math-ch07-coordinate-geometry', 7),
  ('2026-2027', 'MATH_041', 'MATH_041', 8, 'Introduction to Trigonometry', 'Trig ratios, standard angles, sinÂ²A + cosÂ²A = 1', 7, '/modules/math-ch08-trigonometry', '/exam/math-ch08-trigonometry', 8),
  ('2026-2027', 'MATH_041', 'MATH_041', 9, 'Some Applications of Trigonometry', 'Heights & distances, 30Â°/45Â°/60Â° elevation/depression', 5, '/modules/math-ch09-applications-of-trig', '/exam/math-ch09-applications-of-trig', 9),
  ('2026-2027', 'MATH_041', 'MATH_041', 10, 'Circles', 'Tangent perpendicular to radius, equal tangents from external point', 5, '/modules/math-ch10-circles', '/exam/math-ch10-circles', 10),
  ('2026-2027', 'MATH_041', 'MATH_041', 11, 'Areas Related to Circles', 'Area of sector and segment of a circle', 4, '/modules/math-ch11-areas-related-to-circles', '/exam/math-ch11-areas-related-to-circles', 11),
  ('2026-2027', 'MATH_041', 'MATH_041', 12, 'Surface Areas and Volumes', 'Combinations of cubes, cuboids, spheres, hemispheres, cones, cylinders', 6, '/modules/math-ch12-surface-areas-volumes', '/exam/math-ch12-surface-areas-volumes', 12),
  ('2026-2027', 'MATH_041', 'MATH_041', 13, 'Statistics', 'Mean, median, mode of grouped data', 6, '/modules/math-ch13-statistics', '/exam/math-ch13-statistics', 13),
  ('2026-2027', 'MATH_041', 'MATH_041', 14, 'Probability', 'Classical definition of probability, simple problems', 5, '/modules/math-ch14-probability', '/exam/math-ch14-probability', 14),
  ('2026-2027', 'SCI_086', 'SCI_086', 1, 'Chemical Reactions & Equations', 'Balancing, combination, decomposition, displacement, redox', 6, '/modules/sci-ch01-chemical-reactions', '/exam/sci-ch01-chemical-reactions', 15),
  ('2026-2027', 'SCI_086', 'SCI_086', 2, 'Acids, Bases and Salts', 'pH scale, baking soda, washing soda, Plaster of Paris', 6, '/modules/sci-ch02-acids-bases-salts', '/exam/sci-ch02-acids-bases-salts', 16),
  ('2026-2027', 'SCI_086', 'SCI_086', 3, 'Metals and Non-metals', 'Reactivity series, ionic compounds, extraction & corrosion', 6, '/modules/sci-ch03-metals-nonmetals', '/exam/sci-ch03-metals-nonmetals', 17),
  ('2026-2027', 'SCI_086', 'SCI_086', 4, 'Carbon and its Compounds', 'Covalent bonding, homologous series, ethanol, ethanoic acid, soaps', 7, '/modules/sci-ch04-carbon-compounds', '/exam/sci-ch04-carbon-compounds', 18),
  ('2026-2027', 'SCI_086', 'SCI_086', 5, 'Life Processes', 'Nutrition, respiration, transport, excretion in plants & humans', 8, '/modules/sci-ch05-life-processes', '/exam/sci-ch05-life-processes', 19),
  ('2026-2027', 'SCI_086', 'SCI_086', 6, 'Control and Coordination', 'Reflex arc, human brain, plant & animal hormones', 5, '/modules/sci-ch06-control-coordination', '/exam/sci-ch06-control-coordination', 20),
  ('2026-2027', 'SCI_086', 'SCI_086', 7, 'How do Organisms Reproduce?', 'Asexual modes, sexual reproduction in plants & humans', 6, '/modules/sci-ch07-reproduction', '/exam/sci-ch07-reproduction', 21),
  ('2026-2027', 'SCI_086', 'SCI_086', 8, 'Heredity', 'Mendel''s monohybrid/dihybrid crosses, sex determination', 5, '/modules/sci-ch08-heredity', '/exam/sci-ch08-heredity', 22),
  ('2026-2027', 'SCI_086', 'SCI_086', 9, 'Light â€“ Reflection & Refraction', 'Spherical mirrors, lenses, ray diagrams, magnification, power', 8, '/modules/sci-ch09-light-reflection-refraction', '/exam/sci-ch09-light-reflection-refraction', 23),
  ('2026-2027', 'SCI_086', 'SCI_086', 10, 'The Human Eye and the Colourful World', 'Myopia/hypermetropia, prism dispersion, scattering', 4, '/modules/sci-ch10-human-eye', '/exam/sci-ch10-human-eye', 24),
  ('2026-2027', 'SCI_086', 'SCI_086', 11, 'Electricity', 'Ohm''s law, series/parallel resistors, heating effect, power', 7, '/modules/sci-ch11-electricity', '/exam/sci-ch11-electricity', 25),
  ('2026-2027', 'SCI_086', 'SCI_086', 12, 'Magnetic Effects of Electric Current', 'Right-hand thumb rule, Fleming''s left-hand rule, domestic circuits', 6, '/modules/sci-ch12-magnetic-effects', '/exam/sci-ch12-magnetic-effects', 26),
  ('2026-2027', 'SCI_086', 'SCI_086', 13, 'Our Environment', 'Food chains, 10% law, ozone depletion, waste management', 5, '/modules/sci-ch13-our-environment', '/exam/sci-ch13-our-environment', 27),
  ('2026-2027', 'SST_087', 'SST_087', 1, 'The Rise of Nationalism in Europe', 'French Revolution, Mazzini, unification of Germany & Italy', 10, '/modules/sst-ch01-rise-of-nationalism', '/exam/sst-ch01-rise-of-nationalism', 28),
  ('2026-2027', 'SST_087', 'SST_087', 2, 'Nationalism in India', 'Non-Cooperation, Civil Disobedience, Dandi March, map work', 10, '/modules/sst-ch02-nationalism-in-india', '/exam/sst-ch02-nationalism-in-india', 29),
  ('2026-2027', 'ENG_184', 'ENG_184', 1, 'A Letter to God', 'Theme, irony, character sketch of Lencho', 6, '/modules/eng-ch01-letter-to-god', '/exam/eng-ch01-letter-to-god', 30),
  ('2026-2027', 'ENG_184', 'ENG_184', 2, 'Nelson Mandela: Long Walk to Freedom', 'Twin obligations, triumph over apartheid', 6, '/modules/eng-ch02-nelson-mandela', '/exam/eng-ch02-nelson-mandela', 31),
  ('2026-2027', 'LANG_IT', 'LANG_IT', 1, 'Digital Documentation (Advanced)', 'Styles, templates, mail merge', 10, '/modules/it-ch01-digital-documentation', '/exam/it-ch01-digital-documentation', 32),
  ('2026-2027', 'LANG_IT', 'LANG_IT', 2, 'Electronic Spreadsheet (Advanced)', 'Consolidation, subtotals, Goal Seek, macros', 10, '/modules/it-ch02-electronic-spreadsheet', '/exam/it-ch02-electronic-spreadsheet', 33),
  ('2026-2027', 'LANG_IT', 'LANG_IT', 3, 'Database Management System', 'RDBMS, primary key, SQL queries, forms & reports', 12, '/modules/it-ch03-database-management', '/exam/it-ch03-database-management', 34)
on conflict (academic_year, subject_code, chapter_number) do nothing;

insert into public.academic_milestones (batch_id, exam_window, title, target_date, target_readiness_pct, notes)
values
  ('11111111-1111-1111-1111-111111111111', 'quarterly', 'Quarterly / Periodic Test 1', '2026-07-20', 80, 'Real Numbers, Quadratic Equations, Chemical Reactions, Light'),
  ('11111111-1111-1111-1111-111111111111', 'midterm', 'Midterm / Half-Yearly Exam', '2026-09-25', 80, 'Arithmetic Progressions, Trigonometry, Life Processes, Nationalism in India'),
  ('11111111-1111-1111-1111-111111111111', 'pre_board', 'Pre-Board Readiness', '2026-12-20', 85, 'Full syllabus mock + 72h remediation')
on conflict do nothing;
