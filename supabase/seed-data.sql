-- Data seed BelajarKita (hasil dump seed.ts). Jalankan SETELAH schema.sql
-- Semua akun password: password123
BEGIN;

-- users (12)
INSERT INTO "users" ("id", "uuid", "username", "email", "password_hash", "role", "status", "created_at", "updated_at", "deleted_at") VALUES
(1, $q$9ac5f230-18cc-4f51-a2b9-f1783d3dfe7d$q$, $q$admin$q$, $q$admin@belajarkita.id$q$, $q$$2b$10$fFx84pcJdFNMq0AXgaGaOeHBTpsV8iviYToPlxKmC80v9NHWaB.SG$q$, $q$ADMIN$q$, true, $q$2026-12-08 23:34:01.722$q$, $q$2026-12-08 23:34:01.722$q$, NULL),
(2, $q$fd73798f-2cb4-4c0f-bedb-e7709779737c$q$, $q$budi_santoso$q$, $q$budi@belajarkita.id$q$, $q$$2b$10$fFx84pcJdFNMq0AXgaGaOeHBTpsV8iviYToPlxKmC80v9NHWaB.SG$q$, $q$USER$q$, true, $q$2026-12-08 23:34:01.808$q$, $q$2026-12-08 23:34:01.808$q$, NULL),
(3, $q$3a3902e6-7bd5-4c3c-8144-3714e471b61d$q$, $q$siti_rahma$q$, $q$siti@belajarkita.id$q$, $q$$2b$10$fFx84pcJdFNMq0AXgaGaOeHBTpsV8iviYToPlxKmC80v9NHWaB.SG$q$, $q$USER$q$, true, $q$2026-12-08 23:34:01.866$q$, $q$2026-12-08 23:34:01.866$q$, NULL),
(4, $q$a87feccf-bd3e-4698-be84-70107ad56cd0$q$, $q$dimas_pratama$q$, $q$dimas@belajarkita.id$q$, $q$$2b$10$fFx84pcJdFNMq0AXgaGaOeHBTpsV8iviYToPlxKmC80v9NHWaB.SG$q$, $q$USER$q$, true, $q$2026-12-08 23:34:01.925$q$, $q$2026-12-08 23:34:01.925$q$, NULL),
(5, $q$2c7905fa-4de3-46b5-977d-7df61d55f8ac$q$, $q$nadia_putri$q$, $q$nadia@belajarkita.id$q$, $q$$2b$10$fFx84pcJdFNMq0AXgaGaOeHBTpsV8iviYToPlxKmC80v9NHWaB.SG$q$, $q$USER$q$, true, $q$2026-12-08 23:34:01.990$q$, $q$2026-12-08 23:34:01.990$q$, NULL),
(6, $q$1a2856c5-d0ab-4410-b684-462fddc9bb32$q$, $q$fajar_nugroho$q$, $q$fajar@belajarkita.id$q$, $q$$2b$10$fFx84pcJdFNMq0AXgaGaOeHBTpsV8iviYToPlxKmC80v9NHWaB.SG$q$, $q$USER$q$, true, $q$2026-12-08 23:34:02.040$q$, $q$2026-12-08 23:34:02.040$q$, NULL),
(7, $q$dfcca152-b817-4794-a02e-ce2e3e689883$q$, $q$aulia_zahra$q$, $q$aulia@belajarkita.id$q$, $q$$2b$10$fFx84pcJdFNMq0AXgaGaOeHBTpsV8iviYToPlxKmC80v9NHWaB.SG$q$, $q$USER$q$, true, $q$2026-12-08 23:34:02.120$q$, $q$2026-12-08 23:34:02.120$q$, NULL),
(8, $q$c9a1cb9f-b031-44d6-8b55-25236693572a$q$, $q$reza_mahendra$q$, $q$reza@belajarkita.id$q$, $q$$2b$10$fFx84pcJdFNMq0AXgaGaOeHBTpsV8iviYToPlxKmC80v9NHWaB.SG$q$, $q$USER$q$, true, $q$2026-12-08 23:34:02.177$q$, $q$2026-12-08 23:34:02.177$q$, NULL),
(9, $q$1d0349e2-c646-4dff-ba81-c111f188bfb6$q$, $q$putri_amelia$q$, $q$putri@belajarkita.id$q$, $q$$2b$10$fFx84pcJdFNMq0AXgaGaOeHBTpsV8iviYToPlxKmC80v9NHWaB.SG$q$, $q$USER$q$, true, $q$2026-12-08 23:34:02.235$q$, $q$2026-12-08 23:34:02.235$q$, NULL),
(10, $q$bc737004-c66a-42dd-825f-6ad1c9b39cfd$q$, $q$kevin_wijaya$q$, $q$kevin@belajarkita.id$q$, $q$$2b$10$fFx84pcJdFNMq0AXgaGaOeHBTpsV8iviYToPlxKmC80v9NHWaB.SG$q$, $q$USER$q$, true, $q$2026-12-08 23:34:02.299$q$, $q$2026-12-08 23:34:02.299$q$, NULL),
(11, $q$fcb2279e-0c9e-4a91-ba14-36ae6bd0e645$q$, $q$hana_kusuma$q$, $q$hana@belajarkita.id$q$, $q$$2b$10$fFx84pcJdFNMq0AXgaGaOeHBTpsV8iviYToPlxKmC80v9NHWaB.SG$q$, $q$USER$q$, true, $q$2026-12-08 23:34:02.352$q$, $q$2026-12-08 23:34:02.352$q$, NULL),
(12, $q$eeac3833-aa50-45f9-9a97-e3cf515d0196$q$, $q$rafi_akbar$q$, $q$rafi@belajarkita.id$q$, $q$$2b$10$fFx84pcJdFNMq0AXgaGaOeHBTpsV8iviYToPlxKmC80v9NHWaB.SG$q$, $q$USER$q$, true, $q$2026-12-08 23:34:02.401$q$, $q$2026-12-08 23:34:02.401$q$, NULL);
SELECT setval(pg_get_serial_sequence('"users"','id'), (SELECT MAX(id) FROM "users"));

-- user_profiles (12)
INSERT INTO "user_profiles" ("id", "uuid", "user_id", "full_name", "avatar_url", "no_handphone", "bio", "grade_level", "reputation_points", "school_name", "created_at", "updated_at", "deleted_at") VALUES
(1, $q$cf7ba7c0-cb72-4f25-80cd-6d0e9defea89$q$, 1, $q$Tim Akademik BelajarKita$q$, $q$https://api.dicebear.com/9.x/notionists/svg?seed=admin&backgroundColor=b6e3f4$q$, $q$081100000001$q$, $q$Kurator materi SMA, penyusun bank soal simulasi UTBK-SNBT dan OSN, serta moderator diskusi akademik BelajarKita.$q$, $q$Mentor$q$, 1850, $q$BelajarKita Academy$q$, $q$2026-12-08 23:34:01.753$q$, $q$2026-12-08 23:34:01.753$q$, NULL),
(2, $q$ebfb1404-000f-49a7-872c-a5e4f7b28451$q$, 2, $q$Budi Santoso$q$, $q$https://api.dicebear.com/9.x/notionists/svg?seed=budi_santoso&backgroundColor=b6e3f4$q$, $q$081234567890$q$, $q$Target STEI-K ITB jalur UTBK-SNBT dan SM ITB. Fokus latihan Penalaran Umum, Pengetahuan Kuantitatif, dan Kalkulus.$q$, $q$12 SMA$q$, 420, $q$SMAN 8 Jakarta$q$, $q$2026-12-08 23:34:01.827$q$, $q$2026-12-08 23:34:01.827$q$, NULL),
(3, $q$7a836f7d-9cb9-44a2-b663-1f703dc5cfa6$q$, 3, $q$Siti Rahmawati$q$, $q$https://api.dicebear.com/9.x/notionists/svg?seed=siti_rahma&backgroundColor=d1fae5$q$, $q$081298765432$q$, $q$Persiapan Pendidikan Dokter FK UI lewat UTBK-SNBT dan SIMAK UI. Senang berbagi rangkuman konsep Biologi dan Kimia di forum.$q$, $q$12 SMA$q$, 890, $q$SMAN 3 Bandung$q$, $q$2026-12-08 23:34:01.889$q$, $q$2026-12-08 23:34:01.889$q$, NULL),
(4, $q$90b1dd5d-46f2-46d2-8ac1-f08e7d0c8fed$q$, 4, $q$Dimas Pratama$q$, $q$https://api.dicebear.com/9.x/notionists/svg?seed=dimas_pratama&backgroundColor=e9d5ff$q$, $q$081355667788$q$, $q$Gap year fokus mengejar Ilmu Komputer UGM melalui UTBK-SNBT dan UTUL UGM. Rutin membedah pembahasan tryout setiap akhir pekan.$q$, $q$Gap Year PTN$q$, 515, $q$Alumni SMAN 1 Yogyakarta$q$, $q$2026-12-08 23:34:01.943$q$, $q$2026-12-08 23:34:01.943$q$, NULL),
(5, $q$40e40486-f434-4ebb-a785-13447868c924$q$, 5, $q$Nadia Putri Lestari$q$, $q$https://api.dicebear.com/9.x/notionists/svg?seed=nadia_putri&backgroundColor=fde68a$q$, $q$081511223344$q$, $q$Target Psikologi Unair dan UGM di UTBK-SNBT 2026. Fokus mempertajam Literasi Bahasa Indonesia, PPU, dan PBM setiap pagi.$q$, $q$12 SMA$q$, 380, $q$SMAN 2 Surabaya$q$, $q$2026-12-08 23:34:02.005$q$, $q$2026-12-08 23:34:02.005$q$, NULL),
(6, $q$5820e166-d779-46e8-9838-2679ec50e062$q$, 6, $q$Fajar Nugroho$q$, $q$https://api.dicebear.com/9.x/notionists/svg?seed=fajar_nugroho&backgroundColor=b6e3f4$q$, $q$081788990011$q$, $q$Anggota tim olimpiade Fisika dan Informatika sekolah. Suka membedah soal mekanika klasik dan kombinatorika tingkat provinsi.$q$, $q$11 SMA$q$, 640, $q$SMAN 5 Surabaya$q$, $q$2026-12-08 23:34:02.067$q$, $q$2026-12-08 23:34:02.067$q$, NULL),
(7, $q$1ce4f0e5-6512-45f3-9ccb-11c1ba19e0ba$q$, 7, $q$Aulia Zahra$q$, $q$https://api.dicebear.com/9.x/notionists/svg?seed=aulia_zahra&backgroundColor=e9d5ff$q$, $q$081922334455$q$, $q$Persiapan Hubungan Internasional UI jalur SNBT dan SIMAK UI. Menyukai analisis wacana Literasi Bahasa Inggris dan penyusunan jadwal belajar.$q$, $q$12 SMA$q$, 530, $q$MAN Insan Cendekia Serpong$q$, $q$2026-12-08 23:34:02.137$q$, $q$2026-12-08 23:34:02.137$q$, NULL),
(8, $q$3f128d21-38c6-4c03-8dc8-e48ece3843a3$q$, 8, $q$Reza Mahendra$q$, $q$https://api.dicebear.com/9.x/notionists/svg?seed=reza_mahendra&backgroundColor=fde68a$q$, $q$082144556677$q$, $q$Target Statistika dan Sains Data IPB lewat UTBK-SNBT. Gemar latihan soal peluang kontekstual dan analisis laju pertumbuhan data.$q$, $q$12 SMA$q$, 310, $q$SMAN 1 Medan$q$, $q$2026-12-08 23:34:02.193$q$, $q$2026-12-08 23:34:02.193$q$, NULL),
(9, $q$9f6b2b2d-4ffa-4fbe-b474-2a22d35f16c7$q$, 9, $q$Putri Amelia Dewi$q$, $q$https://api.dicebear.com/9.x/notionists/svg?seed=putri_amelia&backgroundColor=d1fae5$q$, $q$085277889900$q$, $q$Fokus masuk Ilmu Ekonomi FEB UI jalur SNBT dan SIMAK UI. Aktif berdiskusi materi keseimbangan pasar, kebijakan moneter, dan akuntansi.$q$, $q$12 SMA$q$, 275, $q$SMAN 1 Denpasar$q$, $q$2026-12-08 23:34:02.252$q$, $q$2026-12-08 23:34:02.252$q$, NULL),
(10, $q$2681aae9-38e0-462a-91b0-56567e9ce1bf$q$, 10, $q$Kevin Wijaya$q$, $q$https://api.dicebear.com/9.x/notionists/svg?seed=kevin_wijaya&backgroundColor=b6e3f4$q$, $q$081833445566$q$, $q$Peserta pembinaan OSN Informatika sejak kelas 10. Fokus berlatih algoritma graf, pencarian biner, dan pemrograman dinamis.$q$, $q$10 SMA$q$, 720, $q$SMA Kolese Kanisius Jakarta$q$, $q$2026-12-08 23:34:02.316$q$, $q$2026-12-08 23:34:02.316$q$, NULL),
(11, $q$6c0d7f30-382d-4c14-b157-1f3c237a324c$q$, 11, $q$Hana Kusuma Ningrum$q$, $q$https://api.dicebear.com/9.x/notionists/svg?seed=hana_kusuma&backgroundColor=d1fae5$q$, $q$085611224433$q$, $q$Target Farmasi UGM 2026. Sedang mendalami stoikiometri larutan penyangga, hidrolisis garam, dan biologi molekuler sel.$q$, $q$12 SMA$q$, 355, $q$SMAN 3 Semarang$q$, $q$2026-12-08 23:34:02.369$q$, $q$2026-12-08 23:34:02.369$q$, NULL),
(12, $q$a60ebb4f-bbd2-492f-915b-fe0483d03ef7$q$, 12, $q$Rafi Akbar Pratama$q$, $q$https://api.dicebear.com/9.x/notionists/svg?seed=rafi_akbar&backgroundColor=fde68a$q$, $q$082299887766$q$, $q$Gap year mengejar Teknik Elektro ITS dan ITB. Fokus memperkuat Fisika rangkaian listrik arus searah dan Matematika Tingkat Lanjut.$q$, $q$Gap Year PTN$q$, 230, $q$Alumni SMAN 1 Makassar$q$, $q$2026-12-08 23:34:02.418$q$, $q$2026-12-08 23:34:02.418$q$, NULL);
SELECT setval(pg_get_serial_sequence('"user_profiles"','id'), (SELECT MAX(id) FROM "user_profiles"));

-- coin_wallets (12)
INSERT INTO "coin_wallets" ("id", "uuid", "user_id", "balance", "locked_balance", "created_at", "updated_at") VALUES
(1, $q$6c197fe4-be90-4386-93b1-7b6f077a4601$q$, 1, $q$9999.00$q$, 0, $q$2026-12-08 23:34:01.778$q$, $q$2026-12-08 23:34:01.778$q$),
(2, $q$f89102d9-f0e8-49a8-9242-640a6c6ce5cc$q$, 2, $q$475.00$q$, 25, $q$2026-12-08 23:34:01.845$q$, $q$2026-12-08 23:34:01.845$q$),
(3, $q$c62677e0-d1a9-4fd2-b6e1-d9f00cb30b03$q$, 3, $q$780.00$q$, 0, $q$2026-12-08 23:34:01.910$q$, $q$2026-12-08 23:34:01.910$q$),
(4, $q$aba9873f-1bc0-43ec-9558-35bf130931ad$q$, 4, $q$340.00$q$, 20, $q$2026-12-08 23:34:01.974$q$, $q$2026-12-08 23:34:01.974$q$),
(5, $q$75488a09-d409-4461-bc5e-78768ccc6220$q$, 5, $q$560.00$q$, 0, $q$2026-12-08 23:34:02.022$q$, $q$2026-12-08 23:34:02.022$q$),
(6, $q$0048fd01-e722-4dce-a4a0-14e491df512b$q$, 6, $q$410.00$q$, 15, $q$2026-12-08 23:34:02.091$q$, $q$2026-12-08 23:34:02.091$q$),
(7, $q$6daf79c6-48ed-494b-98d8-8fcf0691727d$q$, 7, $q$295.00$q$, 15, $q$2026-12-08 23:34:02.166$q$, $q$2026-12-08 23:34:02.166$q$),
(8, $q$4d0a860c-dc76-49ca-8eb6-4f050a5637ca$q$, 8, $q$240.00$q$, 0, $q$2026-12-08 23:34:02.218$q$, $q$2026-12-08 23:34:02.218$q$),
(9, $q$9e639db8-58f3-42e3-aa3c-339cbbaf1e40$q$, 9, $q$310.00$q$, 0, $q$2026-12-08 23:34:02.276$q$, $q$2026-12-08 23:34:02.276$q$),
(10, $q$26eb07d1-a1cf-4e20-ab76-d4906af95472$q$, 10, $q$620.00$q$, 40, $q$2026-12-08 23:34:02.338$q$, $q$2026-12-08 23:34:02.338$q$),
(11, $q$96094e32-2171-4cef-be1d-ff83066e6aca$q$, 11, $q$185.00$q$, 0, $q$2026-12-08 23:34:02.385$q$, $q$2026-12-08 23:34:02.385$q$),
(12, $q$c4ef182f-8587-484f-9b5c-b2d30d06e2c9$q$, 12, $q$150.00$q$, 0, $q$2026-12-08 23:34:02.438$q$, $q$2026-12-08 23:34:02.438$q$);
SELECT setval(pg_get_serial_sequence('"coin_wallets"','id'), (SELECT MAX(id) FROM "coin_wallets"));

-- coin_packages (6)
INSERT INTO "coin_packages" ("id", "uuid", "package_name", "coin_amount", "price_idr", "is_active", "created_at", "updated_at", "deleted_at") VALUES
(1, $q$58e8d6b9-defb-41dd-aa2c-364cf639b449$q$, $q$Mini Pack 25 Koin$q$, 25, 9000, true, $q$2026-12-08 23:34:02.467$q$, $q$2026-12-08 23:34:02.467$q$, NULL),
(2, $q$131d5c43-91b5-42d0-b00f-91069ef9e132$q$, $q$Starter Pack 50 Koin$q$, 50, 15000, true, $q$2026-12-08 23:34:02.481$q$, $q$2026-12-08 23:34:02.481$q$, NULL),
(3, $q$ca8065d5-46d1-4d5b-9321-d60dafedd7da$q$, $q$Reguler Pack 150 Koin$q$, 150, 39000, true, $q$2026-12-08 23:34:02.498$q$, $q$2026-12-08 23:34:02.498$q$, NULL),
(4, $q$1f439bd4-81ed-463e-8392-0d64952a361a$q$, $q$Pejuang Pack 500 Koin$q$, 500, 115000, true, $q$2026-12-08 23:34:02.515$q$, $q$2026-12-08 23:34:02.515$q$, NULL),
(5, $q$96848245-920a-4e0f-99bc-ac0ddad13510$q$, $q$Sultan Pack 1200 Koin$q$, 1200, 249000, true, $q$2026-12-08 23:34:02.531$q$, $q$2026-12-08 23:34:02.531$q$, NULL),
(6, $q$59b58f11-bb56-4337-96cc-4af0efc7e9cc$q$, $q$Intensif Pack 2500 Koin$q$, 2500, 479000, true, $q$2026-12-08 23:34:02.546$q$, $q$2026-12-08 23:34:02.546$q$, NULL);
SELECT setval(pg_get_serial_sequence('"coin_packages"','id'), (SELECT MAX(id) FROM "coin_packages"));

-- membership_plans (5)
INSERT INTO "membership_plans" ("id", "uuid", "plan_name", "plan_type", "max_members", "duration_days", "price_idr", "bonus_coin_per_member", "is_active", "created_at", "updated_at", "deleted_at") VALUES
(1, $q$e2a270d5-4ad1-4531-bbd7-cdbd49dcb9ab$q$, $q$Sprint Mingguan UTBK$q$, $q$INDIVIDUAL$q$, 1, 7, 19000, 20, true, $q$2026-12-08 23:34:02.576$q$, $q$2026-12-08 23:34:02.576$q$, NULL),
(2, $q$78185cac-56c8-41aa-808b-778470dd561c$q$, $q$Mandiri Bulanan SNBT$q$, $q$INDIVIDUAL$q$, 1, 30, 49000, 50, true, $q$2026-12-08 23:34:02.597$q$, $q$2026-12-08 23:34:02.597$q$, NULL),
(3, $q$752570ea-20b2-43bc-af4c-295e52ab42da$q$, $q$Pejuang PTN Semester$q$, $q$INDIVIDUAL$q$, 1, 180, 229000, 300, true, $q$2026-12-08 23:34:02.622$q$, $q$2026-12-08 23:34:02.622$q$, NULL),
(4, $q$1b3f1d34-0fcf-4a99-b4c5-c52e6029f3b9$q$, $q$Kelompok Belajar Bertiga (3 Siswa)$q$, $q$GROUP$q$, 3, 60, 249000, 100, true, $q$2026-12-08 23:34:02.646$q$, $q$2026-12-08 23:34:02.646$q$, NULL),
(5, $q$14cb155f-eccc-4c8f-b3f0-b7039be9c4a9$q$, $q$Rombel Belajar Berlima (5 Siswa)$q$, $q$GROUP$q$, 5, 90, 399000, 150, true, $q$2026-12-08 23:34:02.664$q$, $q$2026-12-08 23:34:02.664$q$, NULL);
SELECT setval(pg_get_serial_sequence('"membership_plans"','id'), (SELECT MAX(id) FROM "membership_plans"));

-- courses (14)
INSERT INTO "courses" ("id", "uuid", "title", "slug", "description", "category", "thumbnail_url", "level", "is_free", "created_at", "updated_at", "deleted_at") VALUES
(1, $q$be2ad312-1504-4b6b-871e-c28e0afbd542$q$, $q$Penalaran Umum (PU): Logika Deduktif, Induktif & Kuantitatif$q$, $q$mastery-penalaran-umum-utbk-2026$q$, $q$Pelajari fondasi logika proposisional, ekuivalensi implikasi, silogisme kuantor, evaluasi sebab-akibat induktif, serta pola barisan bilangan sesuai standar subtes Penalaran Umum UTBK-SNBT.$q$, $q$UTBK-SNBT$q$, $q$/thumbnails/utbk.svg$q$, $q$BEGINNER$q$, true, $q$2026-12-08 23:34:03.193$q$, $q$2026-12-08 23:34:03.193$q$, NULL),
(2, $q$9b86e27f-76ea-4b82-855c-c46dc47c6fef$q$, $q$Pengetahuan & Pemahaman Umum (PPU): Semantik, Kalimat & Kriptografi Bahasa$q$, $q$ppu-semantik-kalimat-snbt$q$, $q$Tajamkan kepekaan semantik, perubahan makna kata, pembentukan afiksasi, pemetaan pola inti sintaksis, hingga strategi sistematis memecahkan soal bahasa buatan (bahasa panda) di SNBT.$q$, $q$UTBK-SNBT$q$, $q$/thumbnails/utbk.svg$q$, $q$BEGINNER$q$, true, $q$2026-12-08 23:34:03.416$q$, $q$2026-12-08 23:34:03.416$q$, NULL),
(3, $q$69d1e946-2b89-4753-b5ae-5cc08a1e35fc$q$, $q$Pemahaman Bacaan & Menulis (PBM): Kaidah EYD V & Kalimat Efektif$q$, $q$pbm-kaidah-eyd-lima-snbt$q$, $q$Kuasai aturan resmi Ejaan Bahasa Indonesia yang Disempurnakan Edisi V (EYD V), ketepatan tanda baca, pembakuan kosakata KBBI, perbaikan kalimat tidak efektif, serta koherensi antarparagraf.$q$, $q$UTBK-SNBT$q$, $q$/thumbnails/utbk.svg$q$, $q$BEGINNER$q$, true, $q$2026-12-08 23:34:03.640$q$, $q$2026-12-08 23:34:03.640$q$, NULL),
(4, $q$c9602a6f-e047-4c66-baf2-3be72aae3923$q$, $q$Pengetahuan Kuantitatif (PK): Aljabar, Geometri & Kecukupan Data$q$, $q$pengetahuan-kuantitatif-snbt-2026$q$, $q$Kuasai teknik manipulasi aljabar tanpa hitung panjang, sifat fungsi dan pertidaksamaan, kesebangunan geometri datar, serta kerangka sistematis menaklukkan soal Kecukupan Data dan Perbandingan P-Q.$q$, $q$UTBK-SNBT$q$, $q$/thumbnails/matematika.svg$q$, $q$INTERMEDIATE$q$, false, $q$2026-12-08 23:34:03.834$q$, $q$2026-12-08 23:34:03.834$q$, NULL),
(5, $q$8de6f5f8-147d-4c07-b62f-d105ecf33b48$q$, $q$Literasi Bahasa Indonesia: Analisis Wacana Ilmiah & Evaluasi Argumen$q$, $q$literasi-bahasa-indonesia-snbt$q$, $q$Latih ketajaman membaca cepat dan kritis pada teks sains populer, sosial-humaniora, dan sastra untuk menemukan simpulan implisit, mengevaluasi kekuatan bukti argumen, serta memverifikasi data lintas teks.$q$, $q$UTBK-SNBT$q$, $q$/thumbnails/bahasa.svg$q$, $q$BEGINNER$q$, true, $q$2026-12-08 23:34:04.038$q$, $q$2026-12-08 23:34:04.038$q$, NULL),
(6, $q$ba39349a-7414-4d5d-aeca-c4534aab5436$q$, $q$Penalaran Matematika (PM): Pemodelan Kontekstual, Peluang & Data$q$, $q$penalaran-matematika-kontekstual-snbt$q$, $q$Ubah soal cerita panjang SNBT menjadi model matematika ringkas pada topik aritmetika sosial, tarif progresif, geometri ruang kontekstual, peluang bersyarat, dan analisis laju pertumbuhan statistik.$q$, $q$UTBK-SNBT$q$, $q$/thumbnails/matematika.svg$q$, $q$INTERMEDIATE$q$, false, $q$2026-12-08 23:34:04.258$q$, $q$2026-12-08 23:34:04.258$q$, NULL),
(7, $q$baf7ba52-951f-476f-a6e4-ef69b5401369$q$, $q$Literasi Bahasa Inggris SNBT: Reading Comprehension, Tone & Paired Passages$q$, $q$literasi-bahasa-inggris-snbt$q$, $q$Kuasai teknik membaca aktif teks akademik berbahasa Inggris untuk menjawab soal gagasan utama, parafrasa kalimat, kosakata kontekstual, nada sikap penulis, hingga sintesis utas diskusi multipenulis.$q$, $q$Bahasa Inggris$q$, $q$/thumbnails/bahasa.svg$q$, $q$INTERMEDIATE$q$, true, $q$2026-12-08 23:34:04.502$q$, $q$2026-12-08 23:34:04.502$q$, NULL),
(8, $q$305ba642-f925-4934-8569-c7cbb58f8daa$q$, $q$Matematika Tingkat Lanjut: Limit, Turunan & Integral (Ujian Mandiri PTN)$q$, $q$matematika-lanjut-kalkulus-ptn$q$, $q$Pendalaman kalkulus SMA untuk Ujian Mandiri PTN (SIMAK UI, UTUL UGM, SM ITB) dan TKA Saintek: limit aljabar-trigonometri, garis singgung kurva, optimasi stasioner, teknik integral, hingga luas dan volume benda putar.$q$, $q$Matematika$q$, $q$/thumbnails/matematika.svg$q$, $q$INTERMEDIATE$q$, false, $q$2026-12-08 23:34:04.735$q$, $q$2026-12-08 23:34:04.735$q$, NULL),
(9, $q$cc206288-0801-44a8-9ad0-56d30766f6a1$q$, $q$Aljabar Linear, Matriks, Kombinatorika & Transformasi Geometri$q$, $q$aljabar-matriks-kombinatorika-sma$q$, $q$Kuasai operasi matriks, sifat determinan dan invers, komposisi transformasi geometri bidang datar, hingga kaidah pencacahan permutasi, kombinasi, dan ekspansi binomial untuk SMA dan seleksi PTN.$q$, $q$Matematika$q$, $q$/thumbnails/matematika.svg$q$, $q$BEGINNER$q$, true, $q$2026-12-08 23:34:04.937$q$, $q$2026-12-08 23:34:04.937$q$, NULL),
(10, $q$fc6c0280-635f-4b58-8e2c-5ee31a8b758d$q$, $q$Fisika SMA: Dinamika Newton, Usaha-Energi & Rangkaian Listrik Arus Searah$q$, $q$fisika-mekanika-listrik-sma$q$, $q$Pahami mekanika klasik dan listrik arus searah secara fisis dan analitis: diagram benda bebas, gaya gesek bidang miring, kekekalan energi-momentum, jembatan Wheatstone, hingga hukum loop Kirchhoff.$q$, $q$Sains$q$, $q$/thumbnails/sains.svg$q$, $q$INTERMEDIATE$q$, true, $q$2026-12-08 23:34:05.136$q$, $q$2026-12-08 23:34:05.136$q$, NULL),
(11, $q$e1d3fb98-5dfc-49ec-80b8-2975c0a12a8c$q$, $q$Kimia SMA: Stoikiometri, Larutan Penyangga (Buffer) & Kesetimbangan$q$, $q$kimia-stoikiometri-buffer-sma$q$, $q$Kuasai perhitungan mol dan pereaksi pembatas, pergeseran kesetimbangan Le Chatelier, pembedahan cepat larutan penyangga vs hidrolisis garam lewat tabel MRS, hingga kurva titrasi asam-basa.$q$, $q$Sains$q$, $q$/thumbnails/sains.svg$q$, $q$INTERMEDIATE$q$, false, $q$2026-12-08 23:34:05.330$q$, $q$2026-12-08 23:34:05.330$q$, NULL),
(12, $q$62c30771-2872-4f74-8821-0e2deb3be052$q$, $q$Biologi SMA: Struktur Sel, Metabolisme Energi & Genetika Molekuler$q$, $q$biologi-sel-metabolisme-genetika-sma$q$, $q$Pelajari mekanisme biologi sel dan molekuler secara terstruktur mulai dari organel dan osmosis membran, neraca ATP respirasi aerob, reaksi terang-gelap fotosintesis, hingga sintesis protein dan genetika Mendel.$q$, $q$Sains$q$, $q$/thumbnails/sains.svg$q$, $q$BEGINNER$q$, true, $q$2026-12-08 23:34:05.521$q$, $q$2026-12-08 23:34:05.521$q$, NULL),
(13, $q$3baad807-ca90-473e-b86d-b655d883c258$q$, $q$Ekonomi SMA: Mekanisme Pasar, Kebijakan Makro & Siklus Akuntansi$q$, $q$ekonomi-pasar-makro-akuntansi-sma$q$, $q$Pelajari konsep inti ekonomi mikro, makro, dan akuntansi perusahaan jasa-dagang untuk SMA dan seleksi PTN: keseimbangan pasar dan pajak, elastisitas, kebijakan fiskal-moneter, hingga jurnal penyesuaian.$q$, $q$Sosial & Ekonomi$q$, $q$/thumbnails/ekonomi.svg$q$, $q$BEGINNER$q$, true, $q$2026-12-08 23:34:05.676$q$, $q$2026-12-08 23:34:05.676$q$, NULL),
(14, $q$5bfbe437-50e7-4423-8316-a5fefc1f9a34$q$, $q$OSN Informatika: Kompleksitas Big-O, Binary Search, Graph & Dynamic Programming$q$, $q$osn-informatika-algoritma-kompetitif$q$, $q$Persiapan terarah Olimpiade Sains Nasional bidang Informatika mulai dari tingkat Kabupaten/Kota hingga Provinsi: estimasi kompleksitas Big-O, Prefix Sum, Binary Search on Answer, BFS/Dijkstra, dan Dynamic Programming dalam C++17.$q$, $q$OSN$q$, $q$/thumbnails/osn.svg$q$, $q$ADVANCED$q$, false, $q$2026-12-08 23:34:05.818$q$, $q$2026-12-08 23:34:05.818$q$, NULL);
SELECT setval(pg_get_serial_sequence('"courses"','id'), (SELECT MAX(id) FROM "courses"));

-- course_modules (28)
INSERT INTO "course_modules" ("id", "uuid", "course_id", "title", "order_index", "created_at", "updated_at", "deleted_at") VALUES
(1, $q$be74ad01-679e-4bb4-b47d-a1c70364e944$q$, 1, $q$Logika Proposisional & Silogisme Kategorik$q$, 1, $q$2026-12-08 23:34:03.211$q$, $q$2026-12-08 23:34:03.211$q$, NULL),
(2, $q$1985f9cd-be20-4f58-aec1-2f81058334e8$q$, 1, $q$Penarikan Kesimpulan & Penalaran Kuantitatif$q$, 2, $q$2026-12-08 23:34:03.338$q$, $q$2026-12-08 23:34:03.338$q$, NULL),
(3, $q$9bd54660-45c3-4a36-a017-4796691f01c5$q$, 2, $q$Relasi Makna, Afiksasi & Pergeseran Semantik$q$, 1, $q$2026-12-08 23:34:03.436$q$, $q$2026-12-08 23:34:03.436$q$, NULL),
(4, $q$8a78afde-1bb9-4f31-b896-e6db92fd6df7$q$, 2, $q$Struktur Sintaksis & Bahasa Buatan (Kriptografi)$q$, 2, $q$2026-12-08 23:34:03.546$q$, $q$2026-12-08 23:34:03.546$q$, NULL),
(5, $q$96387506-128f-4bb3-bae5-f937130e6a9e$q$, 3, $q$Ejaan Bahasa Indonesia EYD Edisi V$q$, 1, $q$2026-12-08 23:34:03.651$q$, $q$2026-12-08 23:34:03.651$q$, NULL),
(6, $q$e22380a8-077c-4f67-8011-77e1fd668c8c$q$, 3, $q$Kalimat Efektif & Koherensi Paragraf$q$, 2, $q$2026-12-08 23:34:03.749$q$, $q$2026-12-08 23:34:03.749$q$, NULL),
(7, $q$b9ed3385-1b52-4da8-93fc-4fff3cb89d1d$q$, 4, $q$Manipulasi Aljabar, Fungsi & Pertidaksamaan$q$, 1, $q$2026-12-08 23:34:03.848$q$, $q$2026-12-08 23:34:03.848$q$, NULL),
(8, $q$bdc1dbca-b8ae-48bc-8159-e8bf7970bf0e$q$, 4, $q$Geometri Datar & Analisis Kecukupan Data$q$, 2, $q$2026-12-08 23:34:03.945$q$, $q$2026-12-08 23:34:03.945$q$, NULL),
(9, $q$836833fc-ccfd-41f4-ae65-16ae695d23ad$q$, 5, $q$Gagasan Pokok, Simpulan Implisit & Struktur Argumen$q$, 1, $q$2026-12-08 23:34:04.060$q$, $q$2026-12-08 23:34:04.060$q$, NULL),
(10, $q$f0ea7760-1165-4a0a-acb8-060b51500102$q$, 5, $q$Sintesis Antarteks & Verifikasi Infografik Wacana$q$, 2, $q$2026-12-08 23:34:04.161$q$, $q$2026-12-08 23:34:04.161$q$, NULL),
(11, $q$c912dc7f-69f1-4ad3-afd3-26e33e84e92a$q$, 6, $q$Pemodelan Aritmetika Sosial, Rasio & Optimasi Ruang$q$, 1, $q$2026-12-08 23:34:04.273$q$, $q$2026-12-08 23:34:04.273$q$, NULL),
(12, $q$85d87c2d-a691-4dfa-acee-722b72cf3f21$q$, 6, $q$Peluang Kejadian & Interpretasi Data Statistik$q$, 2, $q$2026-12-08 23:34:04.370$q$, $q$2026-12-08 23:34:04.370$q$, NULL),
(13, $q$c00ce3e5-6c90-4fad-8782-7fa3f3e1b197$q$, 7, $q$Main Idea, Purpose & Contextual Vocabulary$q$, 1, $q$2026-12-08 23:34:04.526$q$, $q$2026-12-08 23:34:04.526$q$, NULL),
(14, $q$65e1ea70-7b3e-403b-a4e8-60cf3e4e7621$q$, 7, $q$Inference, Author Tone & Paired Passages$q$, 2, $q$2026-12-08 23:34:04.640$q$, $q$2026-12-08 23:34:04.640$q$, NULL),
(15, $q$877ff840-711c-4919-a39c-60318e490149$q$, 8, $q$Limit Fungsi & Aplikasi Turunan$q$, 1, $q$2026-12-08 23:34:04.750$q$, $q$2026-12-08 23:34:04.750$q$, NULL),
(16, $q$f26d5ffb-4735-46aa-969a-3be8cdf3e90c$q$, 8, $q$Teknik Integral & Luas-Volume Benda Putar$q$, 2, $q$2026-12-08 23:34:04.845$q$, $q$2026-12-08 23:34:04.845$q$, NULL),
(17, $q$5e9ce6b2-c927-4052-8f10-bc1308a263c6$q$, 9, $q$Operasi Matriks, Determinan & Transformasi Geometri$q$, 1, $q$2026-12-08 23:34:04.961$q$, $q$2026-12-08 23:34:04.961$q$, NULL),
(18, $q$fbe0c3ee-87d6-4395-9b6f-1e92e5f10ee3$q$, 9, $q$Kaidah Pencacahan, Kombinatorika & Teorema Binomial$q$, 2, $q$2026-12-08 23:34:05.050$q$, $q$2026-12-08 23:34:05.050$q$, NULL),
(19, $q$3d1f105d-2d71-493d-9fd6-9efd2876829d$q$, 10, $q$Dinamika Partikel, Usaha-Energi & Momentum$q$, 1, $q$2026-12-08 23:34:05.151$q$, $q$2026-12-08 23:34:05.151$q$, NULL),
(20, $q$7e01bd0f-e61d-471b-8848-e0b86bf566e4$q$, 10, $q$Rangkaian Listrik Arus Searah (DC) & Hukum Kirchhoff$q$, 2, $q$2026-12-08 23:34:05.235$q$, $q$2026-12-08 23:34:05.235$q$, NULL),
(21, $q$52e34d3d-6771-4003-a295-ad8bd11945c8$q$, 11, $q$Stoikiometri Reaksi & Kesetimbangan Kimia$q$, 1, $q$2026-12-08 23:34:05.352$q$, $q$2026-12-08 23:34:05.352$q$, NULL),
(22, $q$8f108733-e8d1-4116-bfa3-5a0f4b5345f7$q$, 11, $q$Kesetimbangan Ion dalam Larutan Asam-Basa$q$, 2, $q$2026-12-08 23:34:05.446$q$, $q$2026-12-08 23:34:05.446$q$, NULL),
(23, $q$e8d16216-d81f-43ce-9dcb-56bcdafffe83$q$, 12, $q$Biologi Sel, Transport Membran & Metabolisme Energi$q$, 1, $q$2026-12-08 23:34:05.530$q$, $q$2026-12-08 23:34:05.530$q$, NULL),
(24, $q$fa815e7c-5d38-4261-9017-ab702f481859$q$, 12, $q$Fotosintesis & Genetika Molekuler$q$, 2, $q$2026-12-08 23:34:05.602$q$, $q$2026-12-08 23:34:05.602$q$, NULL),
(25, $q$8df524ca-5063-4010-a35d-818b6fbaa267$q$, 13, $q$Ekonomi Mikro: Permintaan, Penawaran & Elastisitas$q$, 1, $q$2026-12-08 23:34:05.688$q$, $q$2026-12-08 23:34:05.688$q$, NULL),
(26, $q$2a18b52c-2991-4097-b5b7-6b2cab65e26a$q$, 13, $q$Ekonomi Makro & Persamaan Dasar Siklus Akuntansi$q$, 2, $q$2026-12-08 23:34:05.752$q$, $q$2026-12-08 23:34:05.752$q$, NULL),
(27, $q$555799d3-328f-4275-aece-f0078d643c2e$q$, 14, $q$Analisis Kompleksitas, Prefix Sum & Binary Search$q$, 1, $q$2026-12-08 23:34:05.829$q$, $q$2026-12-08 23:34:05.829$q$, NULL),
(28, $q$07f215e7-5c94-4411-a375-4d3b9173a220$q$, 14, $q$Penjelajahan Graf & Pemrograman Dinamis (DP)$q$, 2, $q$2026-12-08 23:34:05.910$q$, $q$2026-12-08 23:34:05.910$q$, NULL);
SELECT setval(pg_get_serial_sequence('"course_modules"','id'), (SELECT MAX(id) FROM "course_modules"));

-- lesson_materials (56)
INSERT INTO "lesson_materials" ("id", "uuid", "module_id", "title", "slug", "estimated_read_minutes", "order_index", "is_preview_free", "created_at", "updated_at", "deleted_at") VALUES
(1, $q$95aa6550-4436-4615-a0d1-11a5859869a3$q$, 1, $q$Implikasi, Konvers, Invers & Ekuivalensi Kontraposisi$q$, $q$implikasi-kontraposisi$q$, 14, 1, true, $q$2026-12-08 23:34:03.231$q$, $q$2026-12-08 23:34:03.231$q$, NULL),
(2, $q$687c5d39-83f8-4a98-a71f-bca4b18b946e$q$, 1, $q$Kuantor Universal-Partikular & Silogisme Diagram Venn$q$, $q$silogisme-diagram-venn$q$, 14, 2, true, $q$2026-12-08 23:34:03.301$q$, $q$2026-12-08 23:34:03.301$q$, NULL),
(3, $q$51beaa0b-41f6-438c-9eba-ccb456d332bb$q$, 2, $q$Modus Ponens, Modus Tollens & Rantai Implikasi$q$, $q$modus-ponens-tollens$q$, 13, 1, true, $q$2026-12-08 23:34:03.352$q$, $q$2026-12-08 23:34:03.352$q$, NULL),
(4, $q$7ba703d3-ecde-4bff-8e28-8e5cce9ec276$q$, 2, $q$Pola Barisan Bertingkat, Rasio & Operasi Aritmetika$q$, $q$pola-deret-bertingkat$q$, 12, 2, true, $q$2026-12-08 23:34:03.389$q$, $q$2026-12-08 23:34:03.389$q$, NULL),
(5, $q$3282ae2d-0f94-4d08-8e7d-b5ea90f2dab4$q$, 3, $q$Makna Leksikal, Gramatikal, Polisemi & Perubahan Makna$q$, $q$relasi-makna-semantik-ppu$q$, 13, 1, true, $q$2026-12-08 23:34:03.456$q$, $q$2026-12-08 23:34:03.456$q$, NULL),
(6, $q$b0782abd-2ebb-42e8-9ff0-229af9cb2d42$q$, 3, $q$Afiksasi, Kata Berpasangan Tetap & Kepaduan Frasa$q$, $q$afiksasi-frasa-baku-ppu$q$, 12, 2, true, $q$2026-12-08 23:34:03.502$q$, $q$2026-12-08 23:34:03.502$q$, NULL),
(7, $q$fe7dd392-1f7f-455d-a015-978ac05dc966$q$, 4, $q$Pola Inti Kalimat (S-P-O-K) & Transformasi Kalimat Majemuk$q$, $q$inti-kalimat-transformasi-sintaksis$q$, 14, 1, true, $q$2026-12-08 23:34:03.558$q$, $q$2026-12-08 23:34:03.558$q$, NULL),
(8, $q$c88dc631-f327-43a9-9d3c-7203ccdee9ac$q$, 4, $q$Dekode Bahasa Panda & Kriptografi Morfosintaksis SNBT$q$, $q$bahasa-panda-kriptografi-ppu$q$, 15, 2, true, $q$2026-12-08 23:34:03.608$q$, $q$2026-12-08 23:34:03.608$q$, NULL),
(9, $q$5e00930a-081c-4206-a9c5-a56c1b76ff15$q$, 5, $q$Huruf Kapital, Huruf Miring & Penulisan Kata Gabung$q$, $q$kapital-miring-kata-gabung-eyd$q$, 13, 1, true, $q$2026-12-08 23:34:03.671$q$, $q$2026-12-08 23:34:03.671$q$, NULL),
(10, $q$a48122cf-8225-49dc-84b8-11f34e22d715$q$, 5, $q$Pemakaian Tanda Koma, Titik Koma & Kata Baku Serapan$q$, $q$tanda-baca-kata-baku-eyd$q$, 12, 2, true, $q$2026-12-08 23:34:03.707$q$, $q$2026-12-08 23:34:03.707$q$, NULL),
(11, $q$34024543-b09f-4af3-a6d9-c330a7c8d4a0$q$, 6, $q$Syarat Kalimat Efektif: Kehematan, Paralelisme & Kelogisan$q$, $q$syarat-kalimat-efektif-pbm$q$, 14, 1, true, $q$2026-12-08 23:34:03.765$q$, $q$2026-12-08 23:34:03.765$q$, NULL),
(12, $q$22009425-2936-4284-ac69-6786f3ddff22$q$, 6, $q$Konjungsi Intrakalimat vs Antarkalimat & Kepaduan Wacana$q$, $q$konjungsi-koherensi-paragraf-pbm$q$, 13, 2, true, $q$2026-12-08 23:34:03.800$q$, $q$2026-12-08 23:34:03.800$q$, NULL),
(13, $q$394b10c8-1051-4d3e-b202-e7e16214f898$q$, 7, $q$Identitas Aljabar, Eksponen & Sistem Persamaan Linear-Kuadrat$q$, $q$identitas-aljabar-eksponen-pk$q$, 15, 1, true, $q$2026-12-08 23:34:03.867$q$, $q$2026-12-08 23:34:03.867$q$, NULL),
(14, $q$6fc63fce-6126-4460-a3c9-29491f793571$q$, 7, $q$Fungsi Komposisi, Invers & Pertidaksamaan Pecahan-Mutlak$q$, $q$fungsi-komposisi-pertidaksamaan-pk$q$, 15, 2, false, $q$2026-12-08 23:34:03.908$q$, $q$2026-12-08 23:34:03.908$q$, NULL),
(15, $q$0895d21b-d729-406d-be24-2744744134d0$q$, 8, $q$Kesebangunan Segitiga, Garis Sejajar & Luas Daerah Irisan$q$, $q$geometri-datar-kesebangunan$q$, 14, 1, true, $q$2026-12-08 23:34:03.963$q$, $q$2026-12-08 23:34:03.963$q$, NULL),
(16, $q$5d6b9925-6c85-41ad-8df3-d1b788b1f717$q$, 8, $q$Strategi Soal Kecukupan Data (Pernyataan 1 dan 2) & Perbandingan P-Q$q$, $q$kecukupan-data-perbandingan-pq$q$, 15, 2, false, $q$2026-12-08 23:34:04.005$q$, $q$2026-12-08 23:34:04.005$q$, NULL),
(17, $q$6d48f885-3206-4ec5-9bd9-cb07d48a8b68$q$, 9, $q$Menentukan Gagasan Utama, Tujuan Penulis & Simpulan Tersirat$q$, $q$gagasan-utama-simpulan-tersirat$q$, 13, 1, true, $q$2026-12-08 23:34:04.081$q$, $q$2026-12-08 23:34:04.081$q$, NULL),
(18, $q$14cebb98-6b62-46f4-ae8d-44ceb5186fe4$q$, 9, $q$Evaluasi Klaim, Bukti Empiris & Memperkuat-Memperlemah Argumen$q$, $q$evaluasi-struktur-argumen-ilmiah$q$, 14, 2, true, $q$2026-12-08 23:34:04.120$q$, $q$2026-12-08 23:34:04.120$q$, NULL),
(19, $q$a6d36317-b919-43a6-92f0-768615f372c9$q$, 10, $q$Membandingkan Sudut Pandang Dua Teks Sains & Sosial Humaniora$q$, $q$perbandingan-sudut-pandang-wacana$q$, 12, 1, true, $q$2026-12-08 23:34:04.176$q$, $q$2026-12-08 23:34:04.176$q$, NULL),
(20, $q$9427049a-02ff-4c2d-8221-6e35582b09cd$q$, 10, $q$Verifikasi Pernyataan Benar-Salah Berdasarkan Tabel & Teks Ilmiah$q$, $q$verifikasi-fakta-opini-wacana$q$, 12, 2, true, $q$2026-12-08 23:34:04.212$q$, $q$2026-12-08 23:34:04.212$q$, NULL),
(21, $q$520d2721-eb27-425e-96ff-7e40713f391d$q$, 11, $q$Aritmetika Sosial, Bunga Majemuk, Diskon Bertingkat & Tarif Progresif$q$, $q$aritmetika-sosial-tarif-progresif$q$, 14, 1, true, $q$2026-12-08 23:34:04.283$q$, $q$2026-12-08 23:34:04.283$q$, NULL),
(22, $q$f2a71e61-57d0-489c-b4d2-3095ea66bcc3$q$, 11, $q$Pemodelan Geometri Ruang, Debit Fluida & Optimasi Lintasan$q$, $q$pemodelan-geometri-debit-kontekstual$q$, 15, 2, false, $q$2026-12-08 23:34:04.327$q$, $q$2026-12-08 23:34:04.327$q$, NULL),
(23, $q$3c259d44-81f0-47d5-a931-c1d74b45d4bd$q$, 12, $q$Peluang Bersyarat, Frekuensi Harapan & Pengambilan Sampel$q$, $q$peluang-bersyarat-kontekstual-pm$q$, 14, 1, false, $q$2026-12-08 23:34:04.397$q$, $q$2026-12-08 23:34:04.397$q$, NULL),
(24, $q$3b339cc2-c6c1-4d21-8738-50a2a85f8ce2$q$, 12, $q$Ukuran Pemusatan, Sebaran & Analisis Laju Pertumbuhan Data$q$, $q$analisis-tren-laju-pertumbuhan$q$, 14, 2, true, $q$2026-12-08 23:34:04.446$q$, $q$2026-12-08 23:34:04.446$q$, NULL),
(25, $q$6189c37b-f046-419c-a5a6-bdf8d24ba0d7$q$, 13, $q$Main Idea, Primary Purpose & Supporting Details in Academic Texts$q$, $q$main-idea-vs-supporting-detail$q$, 13, 1, true, $q$2026-12-08 23:34:04.553$q$, $q$2026-12-08 23:34:04.553$q$, NULL),
(26, $q$2436be6c-cd74-4025-b31b-7f4076a92dfc$q$, 13, $q$Contextual Vocabulary, Restatement & Reference Resolution$q$, $q$vocabulary-context-clues$q$, 13, 2, true, $q$2026-12-08 23:34:04.591$q$, $q$2026-12-08 23:34:04.591$q$, NULL),
(27, $q$93fb2700-8c5b-4bfe-9d07-b6ac7afd9c20$q$, 14, $q$Author Attitude, Tone Spectrum & Logical Inference$q$, $q$author-attitude-tone-inference$q$, 13, 1, true, $q$2026-12-08 23:34:04.655$q$, $q$2026-12-08 23:34:04.655$q$, NULL),
(28, $q$e3d2d702-cae2-41c2-88ef-2b0df7f717ad$q$, 14, $q$Paired Passages & Multi-Post Forum Thread Synthesis$q$, $q$paired-passages-forum-synthesis$q$, 14, 2, true, $q$2026-12-08 23:34:04.685$q$, $q$2026-12-08 23:34:04.685$q$, NULL),
(29, $q$e4f9b2b6-c486-4193-bc3f-fbee854fd459$q$, 15, $q$Limit Aljabar, Limit Trigonometri & Aturan L'Hopital$q$, $q$limit-aljabar-lhopital$q$, 16, 1, true, $q$2026-12-08 23:34:04.767$q$, $q$2026-12-08 23:34:04.767$q$, NULL),
(30, $q$217a90e1-fd2b-4081-9172-3022f41bde64$q$, 15, $q$Turunan Aturan Rantai, Garis Singgung & Titik Stasioner$q$, $q$turunan-garis-singgung-optimasi$q$, 15, 2, false, $q$2026-12-08 23:34:04.808$q$, $q$2026-12-08 23:34:04.808$q$, NULL),
(31, $q$bb47ec40-7b3a-4962-b044-80c3c5adfd05$q$, 16, $q$Integral Substitusi, Parsial & Sifat Simetri Integral Tentu$q$, $q$integral-substitusi-parsial-tentu$q$, 15, 1, false, $q$2026-12-08 23:34:04.860$q$, $q$2026-12-08 23:34:04.860$q$, NULL),
(32, $q$f5fd96ae-507b-4626-9630-135428387127$q$, 16, $q$Luas Daerah di Antara Dua Kurva & Volume Benda Putar$q$, $q$luas-kurva-volume-benda-putar$q$, 15, 2, false, $q$2026-12-08 23:34:04.903$q$, $q$2026-12-08 23:34:04.903$q$, NULL),
(33, $q$39e7596f-be99-4431-8984-c127e08f3688$q$, 17, $q$Perkalian Matriks, Determinan, Invers & Persamaan Matriks AX = B$q$, $q$determinan-invers-persamaan-matriks$q$, 14, 1, true, $q$2026-12-08 23:34:04.982$q$, $q$2026-12-08 23:34:04.982$q$, NULL),
(34, $q$87286722-3e5c-4a41-9660-29cb74f51094$q$, 17, $q$Komposisi Transformasi Geometri: Translasi, Rotasi, Refleksi & Dilatasi$q$, $q$matriks-transformasi-geometri$q$, 15, 2, true, $q$2026-12-08 23:34:05.014$q$, $q$2026-12-08 23:34:05.014$q$, NULL),
(35, $q$9c410f88-89b6-4011-9925-530c1ae24731$q$, 18, $q$Aturan Perkalian, Permutasi Siklis, Unsur Sama vs Kombinasi$q$, $q$permutasi-vs-kombinasi$q$, 14, 1, true, $q$2026-12-08 23:34:05.065$q$, $q$2026-12-08 23:34:05.065$q$, NULL),
(36, $q$74302c9a-e15c-4fcf-b427-efec9b7b7821$q$, 18, $q$Prinsip Inklusi-Eksklusi, Distribusi Bola & Ekspansi Binomial Newton$q$, $q$inklusi-eksklusi-binomial-newton$q$, 14, 2, true, $q$2026-12-08 23:34:05.097$q$, $q$2026-12-08 23:34:05.097$q$, NULL),
(37, $q$9e33a853-f0a7-4b13-967f-109f9cc5842e$q$, 19, $q$Diagram Benda Bebas, Hukum Newton, Gaya Gesek & Sistem Katrol$q$, $q$dinamika-newton-bidang-miring$q$, 16, 1, true, $q$2026-12-08 23:34:05.162$q$, $q$2026-12-08 23:34:05.162$q$, NULL),
(38, $q$cea5075f-dde1-4039-aa70-3d52e0cae818$q$, 19, $q$Teorema Usaha-Energi Kinetik, Kekekalan Energi Mekanik & Tumbukan$q$, $q$usaha-energi-kekekalan-momentum$q$, 15, 2, true, $q$2026-12-08 23:34:05.209$q$, $q$2026-12-08 23:34:05.209$q$, NULL),
(39, $q$72843c7a-47b2-4d35-b244-8d4cd585a4fe$q$, 20, $q$Hukum Ohm, Rangkaian Seri-Paralel & Jembatan Wheatstone$q$, $q$rangkaian-hambatan-jembatan-wheatstone$q$, 14, 1, true, $q$2026-12-08 23:34:05.256$q$, $q$2026-12-08 23:34:05.256$q$, NULL),
(40, $q$be54fe5d-f32b-4ba3-bcc0-b5381db0feda$q$, 20, $q$Hukum I dan II Kirchhoff pada Rangkaian Loop Majemuk & Daya Listrik$q$, $q$hukum-kirchhoff-daya-listrik$q$, 15, 2, true, $q$2026-12-08 23:34:05.292$q$, $q$2026-12-08 23:34:05.292$q$, NULL),
(41, $q$f6737624-57ce-484e-94bc-ed00200e3cb4$q$, 21, $q$Konsep Mol, Pereaksi Pembatas, Kadar Zat & Rumus Empiris$q$, $q$konsep-mol-pereaksi-pembatas$q$, 15, 1, true, $q$2026-12-08 23:34:05.369$q$, $q$2026-12-08 23:34:05.369$q$, NULL),
(42, $q$f034dd7b-027d-4e6e-ac86-503cf99b2d4e$q$, 21, $q$Tetapan Kesetimbangan Kc-Kp & Pergeseran Asas Le Chatelier$q$, $q$kesetimbangan-kc-kp-le-chatelier$q$, 14, 2, false, $q$2026-12-08 23:34:05.408$q$, $q$2026-12-08 23:34:05.408$q$, NULL),
(43, $q$49b68fa2-8476-4627-9638-0c8fc0a16413$q$, 22, $q$Membedakan Larutan Penyangga (Buffer) vs Hidrolisis Garam via Tabel MRS$q$, $q$buffer-vs-hidrolisis-garam$q$, 16, 1, true, $q$2026-12-08 23:34:05.459$q$, $q$2026-12-08 23:34:05.459$q$, NULL),
(44, $q$00d63ed0-a396-4617-be43-66013b706d78$q$, 22, $q$Kurva Titrasi Asam-Basa, Titik Ekuivalen & Kelarutan Ksp$q$, $q$titrasi-asam-basa-kelarutan-ksp$q$, 15, 2, false, $q$2026-12-08 23:34:05.489$q$, $q$2026-12-08 23:34:05.489$q$, NULL),
(45, $q$4a4a326d-3471-4697-8e5d-352730f31107$q$, 23, $q$Struktur Organel Sel Eukariotik & Mekanisme Transport Membran$q$, $q$organel-sel-transport-membran$q$, 14, 1, true, $q$2026-12-08 23:34:05.541$q$, $q$2026-12-08 23:34:05.541$q$, NULL),
(46, $q$53ff1e2f-9721-4edc-9a5a-9f624dc15e4b$q$, 23, $q$Tahapan Respirasi Aerob: Glikolisis, Siklus Krebs & Fosforilasi Oksidatif$q$, $q$respirasi-aerob-atp$q$, 15, 2, true, $q$2026-12-08 23:34:05.579$q$, $q$2026-12-08 23:34:05.579$q$, NULL),
(47, $q$b1fb92d7-eec3-4316-bef6-8bde939ebdae$q$, 24, $q$Reaksi Terang Fotofosforilasi, Siklus Calvin & Jalur C3-C4-CAM$q$, $q$fotosintesis-siklus-calvin-c4$q$, 14, 1, true, $q$2026-12-08 23:34:05.615$q$, $q$2026-12-08 23:34:05.615$q$, NULL),
(48, $q$c3707a51-36f1-4b36-94fd-be6fac05c65c$q$, 24, $q$Replikasi DNA, Sintesis Protein (Transkripsi-Translasi) & Hukum Mendel$q$, $q$sintesis-protein-hukum-mendel$q$, 15, 2, true, $q$2026-12-08 23:34:05.639$q$, $q$2026-12-08 23:34:05.639$q$, NULL),
(49, $q$13c5a51c-94b1-4aa3-a190-fe530bc67b58$q$, 25, $q$Pergeseran vs Pergerakan Kurva Permintaan-Penawaran & Keseimbangan Pajak$q$, $q$pergeseran-kurva-permintaan$q$, 15, 1, true, $q$2026-12-08 23:34:05.699$q$, $q$2026-12-08 23:34:05.699$q$, NULL),
(50, $q$ff4d07ff-2530-49af-92e2-4b1136de0b93$q$, 25, $q$Elastisitas Harga, Elastisitas Silang & Struktur Pasar Persaingan$q$, $q$elastisitas-harga-struktur-pasar$q$, 14, 2, true, $q$2026-12-08 23:34:05.724$q$, $q$2026-12-08 23:34:05.724$q$, NULL);
INSERT INTO "lesson_materials" ("id", "uuid", "module_id", "title", "slug", "estimated_read_minutes", "order_index", "is_preview_free", "created_at", "updated_at", "deleted_at") VALUES
(51, $q$980e8edc-42a1-4bb9-8b77-366ec685020e$q$, 26, $q$Pendapatan Nasional (PDB-PNB), Inflasi, Kebijakan Fiskal & Moneter$q$, $q$pendapatan-nasional-fiskal-moneter$q$, 14, 1, true, $q$2026-12-08 23:34:05.760$q$, $q$2026-12-08 23:34:05.760$q$, NULL),
(52, $q$116f792d-4a25-43bb-831d-cf433d2028d0$q$, 26, $q$Persamaan Dasar Akuntansi, Mekanisme Debit-Kredit & Jurnal Penyesuaian$q$, $q$persamaan-akuntansi-jurnal-penyesuaian$q$, 15, 2, true, $q$2026-12-08 23:34:05.796$q$, $q$2026-12-08 23:34:05.796$q$, NULL),
(53, $q$e8177168-cafc-4b14-b550-34f09f190919$q$, 27, $q$Analisis Kompleksitas Waktu Big-O, Batas Operasi & Teknik Prefix Sum$q$, $q$analisis-big-o-optimasi$q$, 16, 1, true, $q$2026-12-08 23:34:05.843$q$, $q$2026-12-08 23:34:05.843$q$, NULL),
(54, $q$3363b850-3a47-479f-881c-8a4c3a75f7a0$q$, 27, $q$Binary Search Monotonik & Teknik Binary Search on the Answer$q$, $q$binary-search-on-answer$q$, 16, 2, false, $q$2026-12-08 23:34:05.872$q$, $q$2026-12-08 23:34:05.872$q$, NULL),
(55, $q$923b0452-cafb-4a2a-9dff-e7f6923af274$q$, 28, $q$Representasi Adjacency List, BFS Lintasan Terpendek & Algoritma Dijkstra$q$, $q$graf-bfs-dijkstra-osn$q$, 16, 1, false, $q$2026-12-08 23:34:05.924$q$, $q$2026-12-08 23:34:05.924$q$, NULL),
(56, $q$8bcab554-e83b-467c-b87e-fddb2b7f3e69$q$, 28, $q$Dynamic Programming: State, Transisi, Knapsack 0/1 & Grid Path$q$, $q$dynamic-programming-knapsack-osn$q$, 17, 2, false, $q$2026-12-08 23:34:05.951$q$, $q$2026-12-08 23:34:05.951$q$, NULL);
SELECT setval(pg_get_serial_sequence('"lesson_materials"','id'), (SELECT MAX(id) FROM "lesson_materials"));

-- lesson_content_blocks (243)
INSERT INTO "lesson_content_blocks" ("id", "uuid", "lesson_id", "block_type", "text_content", "media_url", "caption", "order_index", "created_at", "updated_at") VALUES
(1, $q$acee958f-93d5-4228-8da4-1c296b2b3b1e$q$, 1, $q$TEXT$q$, $q$Dalam subtes Penalaran Umum UTBK-SNBT, pernyataan bersyarat berbentuk implikasi "Jika P maka Q" (ditulis P -> Q) muncul hampir di setiap paket soal. Secara logika formal, implikasi P -> Q hanya bernilai salah pada satu kondisi tunggal, yaitu ketika anteseden P bernilai benar tetapi konsekuen Q bernilai salah. Pada tiga kombinasi nilai kebenaran lainnya, pernyataan implikasi tetap bernilai benar.

Dari satu implikasi dasar P -> Q, kita dapat membentuk tiga variasi kalimat turunan: konvers (Q -> P), invers (~P -> ~Q), dan kontraposisi (~Q -> ~P). Kesalahan terbesar peserta ujian adalah menganggap invers memiliki nilai kebenaran yang sama dengan implikasi awal. Berdasarkan tabel kebenaran, P -> Q hanya ekuivalen (setara 100 persen) dengan dua bentuk: kontraposisi (~Q -> ~P) dan bentuk disjungsi (~P v Q).

Selain itu, perhatikan cara menegasi implikasi. Apabila soal meminta ingkaran atau pernyataan yang menyangkal "Jika P maka Q", kita tidak boleh menjawab dengan kalimat "Jika..." lagi. Negasi dari P -> Q adalah ~(P -> Q) yang ekuivalen dengan P ^ ~Q, dibaca "P terjadi, tetapi Q tidak terjadi".$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:03.273$q$, $q$2026-12-08 23:34:03.273$q$),
(2, $q$3bf00833-d3cc-4a17-82d7-86e1bc8c9169$q$, 1, $q$IMAGE$q$, NULL, $q$/diagrams/logika-tabel-kebenaran.svg$q$, $q$Tabel kebenaran implikasi, kontraposisi, disjungsi setara, dan negasinya$q$, 2, $q$2026-12-08 23:34:03.273$q$, $q$2026-12-08 23:34:03.273$q$),
(3, $q$18c5acb2-48cb-41c7-b4b6-27a394d3f80b$q$, 1, $q$CODE$q$, $q$Pernyataan Awal : P -> Q  ("Jika P, maka Q" / "P hanya jika Q")
Konvers         : Q -> P  (TIDAK ekuivalen dengan P -> Q)
Invers          : ~P -> ~Q (TIDAK ekuivalen dengan P -> Q)
Kontraposisi    : ~Q -> ~P (EKUIVALEN dengan P -> Q)
Bentuk Disjungsi: ~P v Q  (EKUIVALEN dengan P -> Q, "Tidak P atau Q")
Negasi Implikasi: ~(P -> Q) === P ^ ~Q ("P dan tidak Q")

Padanan Kata Penting di Soal SNBT:
- "Q jika P"              -> P -> Q
- "P syarat cukup bagi Q" -> P -> Q
- "Q syarat perlu bagi P" -> P -> Q
- "Tidak P kecuali Q"     -> ~Q -> ~P === P -> Q$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 3, $q$2026-12-08 23:34:03.273$q$, $q$2026-12-08 23:34:03.273$q$),
(4, $q$a8cc242f-20e2-4b26-ab21-656aea757335$q$, 1, $q$CALLOUT$q$, $q$Jangan terjebak sesat pikir penyangkalan anteseden! Dari premis "Jika subsidi pupuk ditambah (P), maka produksi padi naik (Q)", fakta bahwa subsidi tidak ditambah (~P) TIDAK mengizinkan kesimpulan bahwa produksi padi tidak naik (~Q).$q$, NULL, $q$PERINGATAN$q$, 4, $q$2026-12-08 23:34:03.273$q$, $q$2026-12-08 23:34:03.273$q$),
(5, $q$7b0df598-5577-48eb-a608-7123623940de$q$, 1, $q$TEXT$q$, $q$Soal:
Perhatikan pernyataan berikut: "Jika kualitas udara kota memburuk dan curah hujan rendah, maka kasus infeksi saluran pernapasan meningkat." Pernyataan manakah yang PASTI BENAR apabila kasus infeksi saluran pernapasan TIDAK meningkat?
A. Kualitas udara kota memburuk dan curah hujan tinggi.
B. Kualitas udara kota tidak memburuk dan curah hujan tidak rendah.
C. Kualitas udara kota tidak memburuk atau curah hujan tidak rendah.
D. Jika kualitas udara kota membaik, maka curah hujan tinggi.
E. Kasus infeksi menurun karena warga memakai masker.

Pembahasan:
1. Misalkan A = kualitas udara kota memburuk, B = curah hujan rendah, dan C = kasus infeksi saluran pernapasan meningkat. Premis berbentuk (A ^ B) -> C.
2. Diketahui fakta ~C (kasus infeksi tidak meningkat). Gunakan kontraposisi yang sah: ~C -> ~(A ^ B).
3. Terapkan Hukum De Morgan pada ~(A ^ B): negasi dari konjungsi "dan" berubah menjadi disjungsi "atau", sehingga diperoleh ~A v ~B.
4. Terjemahkan kembali ke kalimat verbal: "Kualitas udara kota tidak memburuk ATAU curah hujan tidak rendah".
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 5, $q$2026-12-08 23:34:03.273$q$, $q$2026-12-08 23:34:03.273$q$),
(6, $q$a847b32e-200f-43d7-8566-76c65442b135$q$, 2, $q$TEXT$q$, $q$Soal penalaran deduktif sering kali menggabungkan kuantor universal ("Semua", "Setiap", "Seluruh", "Tidak ada") dengan kuantor partikular ("Sebagian", "Beberapa", "Ada", "Sementara"). Ketika dua premis berkuantor digabungkan, menggambar himpunan dengan Diagram Venn jauh lebih aman daripada mengandalkan intuisi bahasa sehari-hari.

Kuantor universal "Semua A adalah B" berarti lingkaran himpunan A berada sepenuhnya di dalam lingkaran B. Namun, ini tidak berarti semua B adalah A: masih mungkin ada anggota B di luar A. Sebaliknya, kuantor partikular "Sebagian A adalah C" berarti terdapat minimal satu anggota pada irisan himpunan A dan C (A n C != himpunan kosong).

Perhatikan aturan negasi kuantor saat mengevaluasi pernyataan yang pasti salah. Ingkaran dari "Semua siswa membawa kartu ujian" bukanlah "Semua siswa tidak membawa kartu ujian", melainkan "Ada/sebagian siswa yang tidak membawa kartu ujian". Satu contoh penyangkal saja sudah cukup untuk meruntuhkan klaim universal.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:03.321$q$, $q$2026-12-08 23:34:03.321$q$),
(7, $q$02366483-28f3-4442-91d7-b8a4e38f50b2$q$, 2, $q$IMAGE$q$, NULL, $q$/diagrams/silogisme-diagram-venn.svg$q$, $q$Representasi Diagram Venn untuk relasi himpunan Semua A adalah B dan Sebagian A adalah C$q$, 2, $q$2026-12-08 23:34:03.321$q$, $q$2026-12-08 23:34:03.321$q$),
(8, $q$1f2e1995-70f4-431f-934e-f07df6aa774f$q$, 2, $q$CODE$q$, $q$Pola Silogisme Kategorik Sah:
1. Semua A adalah B + Semua B adalah C    => Semua A adalah C
2. Semua A adalah B + Sebagian A adalah C => Sebagian B adalah C (dan Sebagian C adalah B)
3. Semua B adalah C + Sebagian A adalah B => Sebagian A adalah C
4. Semua A adalah B + Tidak ada B yang C  => Tidak ada A yang C

Kasus TIDAK DAPAT DISIMPULKAN Pasti:
- Semua A adalah B + Sebagian B adalah C  => Hubungan A dan C belum pasti beririsan!
- Sebagian A adalah B + Sebagian B adalah C => Tidak ada simpulan pasti antara A dan C.

Negasi Kuantor:
- ~(Semua X adalah Y)    === Sebagian/Ada X yang bukan Y
- ~(Sebagian X adalah Y) === Tidak ada X yang Y (Semua X bukan Y)$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 3, $q$2026-12-08 23:34:03.321$q$, $q$2026-12-08 23:34:03.321$q$),
(9, $q$87887d0a-3a83-40d1-8132-e642e6a2bf37$q$, 2, $q$CALLOUT$q$, $q$Saat bertemu kata "Sebagian A adalah B", jangan langsung menganggap "Sebagian A bukan B" pasti benar secara logika formal! Dalam logika matematika SNBT, kata "sebagian/beberapa" bermakna "minimal satu, bahkan bisa seluruhnya".$q$, NULL, $q$TIP$q$, 4, $q$2026-12-08 23:34:03.321$q$, $q$2026-12-08 23:34:03.321$q$),
(10, $q$fdee5389-a6cd-4da4-b914-059af9347a33$q$, 2, $q$TEXT$q$, $q$Soal:
Semua peserta olimpiade tingkat provinsi telah lulus seleksi tingkat kota. Sebagian anggota klub astronomi SMA Nusantara adalah peserta olimpiade tingkat provinsi. Simpulan manakah yang PASTI BENAR?
A. Semua anggota klub astronomi SMA Nusantara telah lulus seleksi tingkat kota.
B. Sebagian anggota klub astronomi SMA Nusantara belum lulus seleksi tingkat kota.
C. Sebagian yang telah lulus seleksi tingkat kota adalah anggota klub astronomi SMA Nusantara.
D. Tidak ada peserta seleksi tingkat kota yang berasal dari luar klub astronomi.
E. Semua yang lulus seleksi tingkat kota menjadi peserta olimpiade provinsi.

Pembahasan:
1. Buat himpunan: P = peserta olimpiade provinsi, K = lulus seleksi kota, A = anggota klub astronomi.
2. Premis 1: P berada seluruhnya di dalam K (P subset K).
3. Premis 2: A beririsan dengan P (A n P != kosong).
4. Karena seluruh P ada di dalam K, maka irisan A dan P otomatis berada di dalam K. Artinya, sebagian A adalah K, yang setara dengan "Sebagian K adalah A" (Sebagian yang telah lulus seleksi tingkat kota adalah anggota klub astronomi SMA Nusantara).
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 5, $q$2026-12-08 23:34:03.321$q$, $q$2026-12-08 23:34:03.321$q$),
(11, $q$68b2efc0-1793-45c7-bd94-cf0a993ba63a$q$, 3, $q$TEXT$q$, $q$Tiga kaidah inferensi utama yang menguji ketajaman deduktif di UTBK adalah Modus Ponens, Modus Tollens, dan Silogisme Hipotetis (rantai implikasi). Modus Ponens menegaskan syarat cukup: apabila P -> Q benar dan P terbukti terjadi, maka Q wajib terjadi. Modus Tollens menyangkal syarat perlu: apabila P -> Q benar dan Q terbukti tidak terjadi (~Q), maka P pasti tidak terjadi (~P).

Pada soal wacana panjang, pembuat soal kerap menyembunyikan rantai tiga hingga empat implikasi sekaligus, atau mencampurnya dengan disjungsi "P atau R". Kunci menyelesaikannya adalah mengubah setiap kalimat ke simbol huruf kapital singkat di kertas buram, menyamakan bentuk disjungsi menjadi implikasi (~P -> R setara dengan P v R), lalu menyambung ujung-ke-ujung panahnya.

Selain kesimpulan pasti benar, SNBT juga menanyakan kualitas simpulan: "Simpulan pasti benar", "Simpulan mungkin benar", "Simpulan pasti salah", atau "Tidak relevan dengan informasi teks". Jika soal menyajikan premis P -> Q lalu memberikan fakta Q benar, maka simpulan P berstatus "Mungkin benar" (bukan pasti benar dan bukan pasti salah).$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:03.373$q$, $q$2026-12-08 23:34:03.373$q$),
(12, $q$d1905a0f-984e-464b-94ef-313286a001f2$q$, 3, $q$CODE$q$, $q$1. Modus Ponens        : (P -> Q) dan P       ==> Q         [SAH / PASTI BENAR]
2. Modus Tollens       : (P -> Q) dan ~Q      ==> ~P        [SAH / PASTI BENAR]
3. Silogisme Hipotetis : (P -> Q) dan (Q -> R)==> P -> R    [SAH / PASTI BENAR]
4. Silogisme Disjungtif: (P v Q)  dan ~P      ==> Q         [SAH / PASTI BENAR]
5. Dilema Konstruktif  : (P -> Q), (R -> S), (P v R) ==> Q v S

Evaluasi Kualitas Simpulan (Tipe Soal SNBT Terbaru):
- Diketahui P -> Q dan fakta Q  : Klaim "P terjadi" -> MUNGKIN BENAR (belum pasti)
- Diketahui P -> Q dan fakta ~P : Klaim "~Q terjadi" -> MUNGKIN BENAR (belum pasti)
- Diketahui P -> Q dan fakta P  : Klaim "~Q terjadi" -> PASTI SALAH$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:03.373$q$, $q$2026-12-08 23:34:03.373$q$),
(13, $q$a1d81ce0-7163-4c06-b475-2527723beafc$q$, 3, $q$CALLOUT$q$, $q$Jika di dalam teks terdapat dua implikasi yang tidak langsung nyambung seperti (A -> B) dan (~C -> ~B), segera kontraposisikan kalimat kedua menjadi (B -> C). Seketika rantainya tersambung mulus menjadi A -> B -> C!$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:03.373$q$, $q$2026-12-08 23:34:03.373$q$),
(14, $q$a7c49bbd-96fc-4ab9-90a4-b1d4deb8df6f$q$, 3, $q$TEXT$q$, $q$Soal:
Jika laboratorium sekolah memperoleh hibah mikroskop digital, maka praktikum histologi dilaksanakan setiap pekan. Jika guru pembimbing tidak mengikuti pelatihan kalibrasi, maka praktikum histologi tidak dilaksanakan setiap pekan. Pekan ini laboratorium sekolah memperoleh hibah mikroskop digital. Simpulan yang paling tepat adalah...
A. Guru pembimbing tidak mengikuti pelatihan kalibrasi.
B. Guru pembimbing telah mengikuti pelatihan kalibrasi.
C. Praktikum histologi ditunda hingga semester depan.
D. Hibah mikroskop digital dialihkan ke laboratorium fisika.
E. Simpulan tidak dapat ditentukan.

Pembahasan:
1. Terjemahkan ke simbol: H = dapat hibah mikroskop, P = praktikum tiap pekan, K = guru ikut pelatihan kalibrasi.
2. Premis 1: H -> P.
3. Premis 2: ~K -> ~P. Ubah ke kontraposisi agar nyambung dengan P: P -> K.
4. Gabungkan rantai: H -> P -> K, sehingga diperoleh H -> K.
5. Fakta: H benar (memperoleh hibah mikroskop digital). Dengan Modus Ponens pada H -> K, kesimpulan sahnya adalah K benar: guru pembimbing mengikuti pelatihan kalibrasi.
Jawaban: B$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:03.373$q$, $q$2026-12-08 23:34:03.373$q$),
(15, $q$0749a964-40a5-40a7-a153-06cecfaec977$q$, 4, $q$TEXT$q$, $q$Bagian penalaran kuantitatif di dalam subtes Penalaran Umum menguji kecepatan mengenali keteraturan angka melalui barisan bilangan, matriks angka berpola, serta estimasi pecahan/persentase. Berbeda dengan Matematika Lanjut yang menuntut rumus rumit, soal barisan di PU bertumpu pada empat arsitektur dasar: selisih bertingkat, rasio perkalian campuran, barisan larik selang-seling (ganjil-genap), dan barisan rekursif bergaya Fibonacci.

Langkah diagnostik tercepat saat melihat barisan 6 sampai 8 suku adalah memeriksa perilaku pertumbuhannya. Jika angka naik secara perlahan dan stabil, hitung selisih antar-suku berdekatan (tingkat pertama dan tingkat kedua). Jika angka melonjak tajam berkali-kali lipat, uji pola perkalian yang dikombinasikan dengan penjumlahan konstan seperti U(n) = 2*U(n-1) + k. Namun, apabila barisan tampak naik-turun secara zig-zag, hampir dipastikan barisan tersebut terdiri atas dua sub-barisan terpisah pada indeks ganjil (U1, U3, U5, ...) dan indeks genap (U2, U4, U6, ...).

Untuk soal hitungan cepat pecahan dan persentase data tabel, biasakan menghafal ekuivalensi pecahan istimewa (seperti 1/8 = 12,5%, 3/8 = 37,5%, 1/6 = 16,67%, 1/7 = 14,28%). Mengubah persentase keriting menjadi pecahan sederhana memangkas waktu perkalian desimal hingga lebih dari separuh.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:03.404$q$, $q$2026-12-08 23:34:03.404$q$),
(16, $q$e20e60cb-28d2-4130-b353-953ebb1f0c15$q$, 4, $q$CODE$q$, $q$Checklist 15 Detik Pola Barisan:
1. Naik stabil      -> Cek selisih tingkat 1 & 2 (contoh: +3, +5, +7, +9)
2. Naik eksponensial-> Cek kali + tambah (contoh: x2 + 1, x2 + 2, x2 + 3)
3. Zig-zag / acak   -> Pisahkan suku ganjil (U1,U3,U5) & genap (U2,U4,U6)
4. Suku = jumlah 2 sebelumnya -> Pola Fibonacci: U(n) = U(n-1) + U(n-2)
5. Angka kuadrat/kubik dekat  -> Cek n^2 +- 1 atau n^3 +- 1 (3, 8, 15, 24, 35)

Pecahan Istimewa Wajib Hafal:
1/8 = 12,5%   | 3/8 = 37,5%   | 5/8 = 62,5%   | 7/8 = 87,5%
1/6 = 16,67%  | 5/6 = 83,33%  | 1/7 = 14,28%  | 1/9 = 11,11%$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:03.404$q$, $q$2026-12-08 23:34:03.404$q$),
(17, $q$ef63e40c-c286-4af7-a62b-967cb4b56cdc$q$, 4, $q$CALLOUT$q$, $q$Jika sebuah barisan memiliki 7 suku atau lebih dan selisih berdekatannya tampak kacau (misalnya +5, -2, +7, -2, +9), berhenti menghitung selisih lurus! Lingkari suku ke-1, ke-3, ke-5, dan ke-7: polanya langsung terlihat sangat rapi.$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:03.404$q$, $q$2026-12-08 23:34:03.404$q$),
(18, $q$dc41c726-1039-43f7-bdc0-746dd698095f$q$, 4, $q$TEXT$q$, $q$Soal:
Perhatikan barisan bilangan berikut: 4, 18, 9, 15, 16, 12, 25, x, y. Nilai x + y yang memenuhi pola barisan tersebut adalah...
A. 36
B. 42
C. 45
D. 48
E. 55

Pembahasan:
1. Barisan terlihat naik-turun (4 ke 18 naik, 18 ke 9 turun, 9 ke 15 naik) dan terdiri dari banyak suku. Pisahkan menjadi dua larik selang-seling.
2. Larik indeks ganjil (U1, U3, U5, U7, U9): 4, 9, 16, 25, y. Ini adalah bilangan kuadrat berurutan: 2^2, 3^2, 4^2, 5^2, maka y = 6^2 = 36.
3. Larik indeks genap (U2, U4, U6, U8): 18, 15, 12, x. Ini adalah barisan aritmetika dengan beda -3, maka x = 12 - 3 = 9.
4. Hitung nilai yang ditanyakan: x + y = 9 + 36 = 45.
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:03.404$q$, $q$2026-12-08 23:34:03.404$q$),
(19, $q$55cabd87-231b-4aaa-8fcf-d26c82a28f41$q$, 5, $q$TEXT$q$, $q$Subtes Pengetahuan dan Pemahaman Umum (PPU) sangat gemar menguji ketelitian membedakan relasi makna kata di dalam konteks kalimat. Dua konsep dasar yang wajib dibedakan adalah polisemi dan homonimi. Polisemi adalah satu kata yang memiliki banyak makna tetapi masih terhubung dalam satu akar konsep dasar, misalnya kata "kepala" pada "kepala sekolah", "kepala keluarga", dan "kepala surat" yang sama-sama bermakna bagian teratas atau pemimpin. Sebaliknya, homonimi adalah dua kata berbeda asal-usul yang kebetulan sama bentuk dan bunyinya, seperti "bisa" (racun ular) dan "bisa" (mampu).

Selain relasi hierarki makna berupa hiponimi (kata khusus) dan hipernimi (kata umum/payung), PPU juga menguji sejarah pergeseran makna kata. Meluas (generalisasi) terjadi ketika cakupan makna sekarang lebih lebar daripada makna asalnya, seperti kata "berlayar" yang dulu khusus memakai layar kain kini mencakup semua perjalanan laut bermesin. Menyempit (spesialisasi) terjadi sebaliknya, seperti kata "sarjana" yang dulu berarti semua orang pandai kini khusus lulusan S-1.

Perhatikan pula perubahan nilai rasa kata: ameliorasi membuat nilai rasa kata menjadi lebih sopan atau terhormat (misalnya "pramuniaga" menggantikan "pelayan toko", atau "tunarungu" menggantikan "tuli"), sedangkan peyorasi menurunkan nilai rasa kata menjadi lebih kasar atau negatif dibanding makna dahulunya (misalnya "gerombolan" atau "kroninya").$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:03.477$q$, $q$2026-12-08 23:34:03.477$q$),
(20, $q$e47d8ae2-db7b-4508-8d7e-71699fbbb2d1$q$, 5, $q$CODE$q$, $q$Peta Relasi & Perubahan Makna PPU:
- Hipernimi vs Hiponimi : "Unggas" (hipernim/umum) -> merpati, itik, elang (hiponim/khusus)
- Polisemi              : 1 kata banyak makna masih sekonsep ("kaki meja", "kaki gunung")
- Homonimi              : Ejaan & lafal sama, makna tak berhubungan ("hak sepatu" vs "hak asasi")
- Homograf              : Ejaan sama, lafal beda ("apel" buah vs "apel" upacara; "mental" vs "mental")
- Homofon               : Lafal sama, ejaan beda ("bank" vs "bang"; "massa" vs "masa")
- Sinestesia            : Pertukaran dua indra ("kata-katanya pedas", "tatapannya dingin")
- Asosiasi              : Perumpamaan sifat ke benda ("amplop" = uang suap, "kursi" = jabatan)$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:03.477$q$, $q$2026-12-08 23:34:03.477$q$),
(21, $q$5acdbcfd-6743-43d4-ad95-6668b589030d$q$, 5, $q$CALLOUT$q$, $q$Untuk menguji apakah kalimat mengandung perubahan makna sinestesia, cek apakah kata sifat indra yang satu dipasangkan dengan objek indra yang lain: contohnya "suaranya cerah" (suara = pendengaran, cerah = penglihatan).$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:03.477$q$, $q$2026-12-08 23:34:03.477$q$),
(22, $q$3ad7e453-eff5-4d75-896c-1eb0bf7e61bd$q$, 5, $q$TEXT$q$, $q$Soal:
Perhatikan kalimat berikut: "Komentar tajam pengamat ekonomi itu membuat suasana diskusi panel mendadak terasa dingin." Pola pergeseran makna pada frasa "komentar tajam" dan "suasana terasa dingin" sejenis dengan kalimat...
A. Para sarjana teknik berkumpul di aula universitas pagi ini.
B. Bapak dan Ibu dipersilakan menempati kursi depan yang telah disediakan.
C. Senyum manis petugas perpustakaan itu menyambut siswa yang baru datang.
D. Kapal kargo tersebut telah berlayar melintasi Samudra Hindia selama dua pekan.
E. Ia harus merogoh amplop tebal agar perizinan usahanya cepat selesai.

Pembahasan:
1. Identifikasi gejala semantik pada soal: "komentar" (indra pendengaran) disifati dengan "tajam" (indra peraba). Ini adalah gejala sinestesia, yaitu pertukaran tanggapan antar-indra.
2. Cek opsi satu per satu: Opsi A (sarjana = spesialisasi), Opsi B (Bapak/Ibu = generalisasi atau makna denotatif sapaan), Opsi D (berlayar = generalisasi), Opsi E (amplop = asosiasi).
3. Pada Opsi C, "senyum" ditangkap oleh indra penglihatan, sedangkan "manis" adalah sifat indra pengecap. Terjadi pertukaran dua indra (sinestesia) yang persis sejenis.
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:03.477$q$, $q$2026-12-08 23:34:03.477$q$),
(23, $q$b5ebee01-a54a-43e7-8f6c-3178cb0e7391$q$, 6, $q$TEXT$q$, $q$Soal PPU sering menanyakan pasangan imbuhan (afiks) yang menghasilkan makna gramatikal setara, misalnya makna resiprokal (saling), kausatif (membuat jadi), lokatif, atau hasil perbuatan. Kunci menganalisisnya adalah mengupas kata berimbuhan hingga kembali ke kelas kata dasarnya (apakah verba, nomina, atau adjektiva) sebelum membandingkan makna imbuhannya. Misalnya, konfiks ke-an pada "kehujanan" bermakna terkena/menderita, berbeda dengan ke-an pada "kemanusiaan" yang bermakna hal/sifat.

Selain afiksasi, cermati hukum peluluhan fonem K-T-S-P saat bertemu prefiks meN- atau peN-. Huruf awal k, t, s, dan p yang diikuti huruf vokal WAJIB luluh (misalnya meN- + kupas -> mengupas, meN- + memesona? Hati-hati: kata dasarnya "pesona", sehingga meN- + pesona -> memesona, bukan mempesona!). Sebaliknya, jika huruf k, t, s, p diikuti oleh konsonan (gugus konsonan), huruf awal tersebut TIDAK luluh, kecuali pada prefiks berimbuhan bertingkat tertentu seperti "memperhatikan". Maka kita menulis "memproduksi", "mengkritik", "mentransfer", dan "mensyukuri" (sy adalah satu fonem konsonan).

Topik krusial berikutnya adalah kata berpasangan tetap (idiomatik preposisional). Banyak kalimat terdengar wajar di percakapan lisan tetapi salah secara kaidah baku, seperti "terdiri dari" yang seharusnya "terdiri atas" (atau "terdiri dari" dalam konteks bahan pembentuk tertentu, namun dalam SNBT pasangan baku kolektif adalah "terdiri atas"), "bergantung kepada" yang seharusnya "bergantung pada", dan "sesuai dengan" (bukan "sesuai sama" atau "sesuai" tanpa preposisi saat diikuti nomina).$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:03.521$q$, $q$2026-12-08 23:34:03.521$q$),
(24, $q$3f40af5a-404d-4ef0-b877-2009391eb2bb$q$, 6, $q$CODE$q$, $q$Hukum Peluluhan K-T-S-P + Vokal (meN- / peN-):
- meN- + pesona -> memesona      (BUKAN mempesona)
- meN- + ubah   -> mengubah      (BUKAN merubah, kata dasar: ubah)
- meN- + taati  -> menaati       (BUKAN mentaati)
- meN- + terjemah -> menerjemahkan (BUKAN menterjemahkan)
- Gugus konsonan TIDAK luluh: mengkritik, memproduksi, memproses, mengklasifikasi
  (Pengecualian populer KBBI: memengaruhi dari kata dasar pengaruh, memerhatikan dari perhati)

Pasangan Preposisi Baku (Idiomatik):
- terdiri atas       | bergantung pada     | sesuai dengan
- berbeda dengan     | berkaitan dengan    | berdampak pada
- disebabkan oleh    | dibagi atas / menjadi| berbicara tentang$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:03.521$q$, $q$2026-12-08 23:34:03.521$q$),
(25, $q$f096a249-ae4d-4535-9382-d0607f2c5d6f$q$, 6, $q$CALLOUT$q$, $q$Bedakan kata dasar "pengaruh" dan "perhati"! Dalam KBBI Edisi V/VI, bentuk baku untuk meN- + pengaruh adalah "memengaruhi" (p luluh), sedangkan bentuk berprefiks per- + hati + meN- + -kan adalah "memperhatikan" (bukan memerhatikan!).$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:03.521$q$, $q$2026-12-08 23:34:03.521$q$),
(26, $q$b0f10179-7248-463b-a7d6-c03411c82dce$q$, 6, $q$TEXT$q$, $q$Soal:
Makna konfiks peN-...-an pada kata "pemukiman" dalam kalimat "Pemerintah mempercepat pemukiman kembali warga terdampak erupsi" memiliki kesejajaran makna gramatikal dengan kata bercetak tebal pada kalimat...
A. Warga bergotong royong membersihkan saluran air di **permukiman** padat penduduk.
B. **Pegunungan** Bukit Barisan membentang sepanjang Pulau Sumatra.
C. Proses **pengeringan** biji kakao membutuhkan sinar matahari yang stabil.
D. **Peristirahatan** terakhir pahlawan nasional itu dikunjungi banyak pelajar.
E. **Penghasilan** petani kopi meningkat tajam pada musim panen tahun ini.

Pembahasan:
1. Bedakan "pemukiman" (peN-...-an) dengan "permukiman" (per-...-an)! "Pemukiman" bermakna PROSES/perbuatan memukimkan, sedangkan "permukiman" bermakna TEMPAT bermukim.
2. Evaluasi makna gramatikal tiap opsi: A (permukiman = tempat), B (pegunungan = kumpulan/tempat), C (pengeringan = proses/perbuatan mengeringkan), D (peristirahatan = tempat), E (penghasilan = hasil).
3. Kata yang sama-sama menyatakan makna proses/perbuatan adalah "pengeringan".
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:03.521$q$, $q$2026-12-08 23:34:03.521$q$),
(27, $q$1f1fd90f-2beb-4da8-b366-90892024b195$q$, 7, $q$TEXT$q$, $q$Menemukan inti kalimat atau kalimat berpola setara adalah soal langganan PPU dan PBM. Inti kalimat diperoleh dengan membuang seluruh keterangan tambahan, perluasan anak kalimat (yang diawali kata "yang", "ketika", "karena", "meskipun"), serta aposisi, sehingga tersisa kerangka utama Subjek + Predikat (+ Objek atau Pelengkap apabila predikatnya menuntut kehadiran keduanya).

Kunci terpenting dalam membedah fungsi kalimat bahasa Indonesia adalah membedakan Objek (O), Pelengkap (Pel), dan Keterangan (K). Objek selalu berupa nomina/frasa nominal yang terletak langsung di belakang predikat verba transitif aktif (biasanya berawalan meN-) dan DAPAT berubah menjadi Subjek ketika kalimat dipasifkan (di-). Pelengkap juga terletak di belakang predikat (sering kali verba berawalan ber-, ter-, menjadi, merupakan, atau ke-an), tetapi TIDAK DAPAT dijadikan Subjek kalimat pasif. Adapun Keterangan bersifat luwes: umumnya didahului preposisi (di, ke, dari, pada, dalam, untuk, secara) dan posisinya bisa dipindah ke awal atau akhir kalimat tanpa merusak makna.

Ingat satu aturan emas: Subjek dan Objek TIDAK BOLEH didahului oleh preposisi! Apabila sebuah kalimat diawali kata "Dalam penelitian ini membuktikan bahwa...", fungsi "Dalam penelitian ini" berubah menjadi Keterangan sehingga kalimat tersebut kehilangan Subjek dan menjadi tidak baku.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:03.580$q$, $q$2026-12-08 23:34:03.580$q$),
(28, $q$b9fc89fb-dad2-4c5c-927f-67078c6b9780$q$, 7, $q$CODE$q$, $q$Uji Cepat Fungsi Sintaksis:
1. SUBJEK (S)    : Menjawab Apa/Siapa sebelum P; TIDAK diawali preposisi (di/dalam/bagi/untuk).
2. PREDIKAT (P)  : Umumnya verba/adjektiva; dapat diuji dengan kata negasi "tidak" atau "bukan".
3. OBJEK (O)     : Di belakang P aktif transitif (meN-); BISA jadi Subjek saat kalimat dipasifkan.
4. PELENGKAP(Pel): Di belakang P intransitif (ber-, menjadi, merupakan); TIDAK BISA dipasifkan.
5. KETERANGAN (K): Diawali preposisi / konjungsi waktu-tempat-sebab; POSISI BISA DIPINDAH.

Contoh Perbandingan:
- Siswa (S) menyusun (P) laporan praktikum (O).         -> Laporan praktikum disusun siswa (BISA = O)
- Negara kita (S) berdasarkan (P) Pancasila (Pel).      -> TIDAK BISA dipasifkan (= Pel)
- Sejak pagi (K) peneliti (S) mengamati (P) sampel (O). -> Pola: K - S - P - O$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:03.580$q$, $q$2026-12-08 23:34:03.580$q$),
(29, $q$f7ac7726-d7a3-46f8-a5c6-28f270fc3d2d$q$, 7, $q$CALLOUT$q$, $q$Saat mencari "inti kalimat" dari kalimat sepanjang 4 baris, coret segera semua bagian setelah kata "yang" hingga batas fungsi berikutnya, serta coret semua frasa yang diawali kata depan (di, pada, dalam, menurut, berdasarkan).$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:03.580$q$, $q$2026-12-08 23:34:03.580$q$),
(30, $q$f7fc9176-07ea-457d-a698-5a5b028eb96a$q$, 7, $q$TEXT$q$, $q$Soal:
Perhatikan kalimat berikut: "Melalui teleskop radio beresolusi tinggi, tim astronom internasional yang bekerja di Gurun Atacama berhasil mendeteksi sinyal gelombang gravitasi purba." Pola fungsi sintaksis kalimat tersebut setara dengan kalimat...
A. Para arkeolog muda menemukan artefak perunggu di lembah sungai kuno.
B. Dengan metode kromatografi gas, analis laboratorium memisahkan senyawa volatil tersebut.
C. Penelitian terbaru itu merupakan terobosan besar bagi dunia kedokteran molekuler.
D. Di ruang sidang utama dibahas rancangan anggaran pendidikan daerah.
E. Ketika musim kemarau tiba, debit air waduk menyusut secara drastis.

Pembahasan:
1. Bedah fungsi kalimat soal:
   - "Melalui teleskop radio beresolusi tinggi," = Keterangan (K, diawali preposisi melalui).
   - "tim astronom internasional yang bekerja di Gurun Atacama" = Subjek (S, perluasan dengan "yang").
   - "berhasil mendeteksi" = Predikat (P, verba aktif transitif).
   - "sinyal gelombang gravitasi purba" = Objek (O, dapat dipasifkan menjadi "sinyal ... berhasil dideteksi").
   Pola soal adalah K - S - P - O.
2. Cek pola tiap opsi:
   - A: S - P - O - K
   - B: "Dengan metode kromatografi gas," (K) + "analis laboratorium" (S) + "memisahkan" (P) + "senyawa volatil tersebut" (O) -> Pola K - S - P - O.
   - C: S - P - Pel - K
   - D: K - P - S (kalimat pasif inversi)
   - E: K - S - P - K (menyusut intransitif)
Jawaban: B$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:03.580$q$, $q$2026-12-08 23:34:03.580$q$),
(31, $q$219ae219-d96c-4441-98c8-ca96008e92aa$q$, 8, $q$TEXT$q$, $q$Soal bahasa buatan (populer disebut "bahasa panda") di subtes PPU menguji kemampuan linguistik komputasional dasar tanpa memerlukan pengetahuan bahasa asing apa pun. Terdapat dua keluarga besar soal bahasa panda: pertama, kriptografi geser huruf (Caesar cipher / substitusi alfabet); kedua, terjemahan morfosintaksis bahasa hipotesis yang memiliki aturan urutan kata dan imbuhan tersendiri.

Untuk tipe geser huruf, segera ubah huruf ke nomor indeks alfabet A=1 hingga Z=26, lalu cek selisih maju/mundur pada 2 huruf pertama dan terakhir. Waspadai pola pembalikan kata (reverse) sebelum digeser, atau pergeseran berselang-seling (+2, -1, +2, -1).

Untuk tipe bahasa hipotesis (misalnya diberikan 3 kalimat contoh bahasa X beserta artinya dalam bahasa Indonesia), lakukan eliminasi irisan kata! Cari dua kalimat bahasa Indonesia yang memiliki satu kata yang sama (misalnya sama-sama memuat kata "kucing" atau "melihat"), lalu cari morfem/kata yang berulang di kedua kalimat bahasa buatan tersebut. Setelah kosakata dasar ketemu, amati urutan sintaksisnya (apakah bahasa itu memakai urutan S-O-P, P-S-O, atau membalik posisi kata sifat menjadi sebelum kata benda, serta penanda jamak/kala lampau/pasif).$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:03.626$q$, $q$2026-12-08 23:34:03.626$q$),
(32, $q$fa93affe-8332-4888-a3d9-03c429b8ef85$q$, 8, $q$CODE$q$, $q$Indeks Cepat Alfabet (Kelipatan 5, Jembatan EJOTY):
E = 5   |   J = 10   |   O = 15   |   T = 20   |   Y = 25

Algoritma 4 Langkah Bahasa Hipotesis:
1. IRISAN KOSAKATA : Bandingkan 2 kalimat yang punya 1 kata sama -> kunci arti morfem dasar.
2. CEK URUTAN S-P-O: Perhatikan apakah Subjek di depan/belakang, atau Objek mendahului Predikat.
3. CEK URUTAN FRASA: Bahasa Indonesia = D-M (buku biru); Bahasa Hipotesis sering M-D (biru buku).
4. CEK AFIKS/KALA  : Perhatikan imbuhan penanda pasif, negasi, kepemilikan, atau bentuk jamak.$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:03.626$q$, $q$2026-12-08 23:34:03.626$q$),
(33, $q$dd7aa062-96d9-4bcb-a458-8bcf6c1c5d80$q$, 8, $q$CALLOUT$q$, $q$Jangan terburu-buru menganggap urutan kata di bahasa buatan sama dengan urutan bahasa Indonesia! Banyak peserta menemukan arti tiap kata dengan benar, tetapi gagal di langkah akhir karena lupa mengecek apakah bahasa buatan tersebut berpola S-O-P atau O-P-S.$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:03.626$q$, $q$2026-12-08 23:34:03.626$q$),
(34, $q$4a7ebbf2-68b9-4871-8aa6-244a9801c5da$q$, 8, $q$TEXT$q$, $q$Soal:
Dalam suatu bahasa buatan diketahui data terjemahan berikut:
- "nara piko vel" berarti "dokter muda datang"
- "sima piko tor" berarti "guru muda membaca"
- "sima zeno narati" berarti "dokter dibantu guru"
Jika kata sifat senior dalam bahasa buatan tersebut adalah "baku", bagaimanakah cara mengatakan "guru senior dibantu dokter"?
A. sima baku zeno narati
B. nara zeno simati baku
C. nara zeno sima bakuti
D. simati baku zeno nara
E. bakuti sima zeno nara

Pembahasan:
1. Cari irisan kalimat 1 dan 2: arti bahasa Indonesia sama-sama memuat kata "muda", sedangkan kalimat bahasa buatan sama-sama memuat kata "piko" di posisi kedua. Maka piko = muda, nara = dokter, vel = datang, sima = guru, dan tor = membaca. Urutan frasa nominalnya adalah Nomina + Adjektiva ("nara piko" = dokter muda).
2. Analisis kalimat 3: "sima zeno narati" berarti "dokter dibantu guru". Perhatikan bahwa pelaku yang membantu adalah guru ("sima", diletakkan paling depan tanpa akhiran), kata kerja adalah "zeno", sedangkan penerima bantuan adalah dokter yang diberi akhiran penanda objek pasif "-ti" ("narati", diletakkan paling belakang).
3. Terapkan aturan yang sama untuk "guru senior dibantu dokter": pelaku yang membantu adalah dokter ("nara", di depan), diikuti verba "zeno", diikuti frasa penerima bantuan "guru senior" ("sima baku") yang mendapat akhiran penanda "-ti" di ujung frasanya menjadi "sima bakuti".
4. Susunan lengkapnya adalah "nara zeno sima bakuti".
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:03.626$q$, $q$2026-12-08 23:34:03.626$q$),
(35, $q$fc4179a2-97be-43d2-a882-91f7e1923b21$q$, 9, $q$TEXT$q$, $q$Dalam EYD Edisi V, aturan huruf kapital pada nama geografi dan jabatan adalah jebakan yang paling sering memakan korban di subtes PBM. Huruf kapital dipakai pada nama geografi HANYA jika diikuti nama diri tempatnya (misalnya: Sungai Kapuas, Gunung Semeru, Selat Sunda). Namun, huruf kapital TIDAK dipakai apabila istilah geografi tersebut berdiri sendiri sebagai jenis ruang ("berenang di sungai") ATAU menyatakan nama jenis flora/fauna/kuliner khas yang sudah menjadi istilah umum (misalnya: jeruk bali, kacang bogor, pisang ambon, petai cina, gula jawa, kunci inggris). Sebaliknya, karya budaya yang bukan nama jenis biologis tetap kapital pada nama tempatnya, seperti batik Pekalongan, ukiran Jepara, dan tari Bali.

Aturan serupa berlaku untuk gelar dan jabatan: "Gubernur Jawa Tengah" dan "Profesor Soepomo" ditulis kapital karena diikuti nama orang atau nama wilayah/instansi pengganti nama diri, sedangkan "Dilantik menjadi gubernur tahun lalu" ditulis huruf kecil. Huruf miring (italik) digunakan untuk tiga fungsi utama: menuliskan judul buku/jurnal/surat kabar yang dikutip dalam naskah, menegaskan atau mengkhususkan huruf/kata yang sedang dibahas, serta menuliskan ungkapan bahasa asing atau bahasa daerah yang belum diserap ke dalam KBBI.

Untuk gabungan kata dan bentuk terikat, ingat rumus sederhana ini: gabungan kata yang hanya mendapat awalan saja ATAU akhiran saja tetap ditulis TERPISAH (bertepuk tangan, menganak sungai, garis bawahi, sebar luaskan). Gabungan kata baru ditulis SERANGKAI apabila diapit oleh awalan dan akhiran sekaligus (menggarisbawahi, menyebarluaskan, mempertanggungjawabkan). Adapun bentuk terikat seperti antar-, pasca-, sub-, non-, pra-, multi-, dan mancanegara ditulis serangkai dengan kata yang mengikutinya (antarkota, pascasarjana, nonformal), kecuali jika diikuti kata berhuruf awal kapital maka disambung tanda hubung (non-ASEAN).$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:03.690$q$, $q$2026-12-08 23:34:03.690$q$),
(36, $q$0d361106-a247-4151-ba8e-e90b3e24fce3$q$, 9, $q$CODE$q$, $q$1. Geografi vs Nama Jenis:
   - KAPITAL : Danau Toba, Teluk Jakarta, batik Solo, film Korea, sarung Makassar
   - KECIL   : garam inggris, jeruk bali, gula jawa, bika ambon, soto lamongan (nama jenis kuliner/hayati)

2. Gabungan Kata Berimbuhan:
   - Awalan saja / Akhiran saja -> PISAH   : bekerja sama, terima kasih, beri tahu, tanda tangani
   - Konfiks (Awalan + Akhiran) -> GABUNG  : memberitahukan, menandatangani, pertanggungjawaban

3. Bentuk Terikat & Partikel:
   - SERANGKAI : antarpulau, pascapanen, prasejarah, caturwulan, ekstrakurikuler, tunawisma
   - "pun" PISAH (bermakna juga): apa pun, siapa pun, sekali pun (1 kali juga)
   - "pun" GABUNG (konjungsi padu, 12 kata): adapun, andaipun, ataupun, bagaimanapun, biarpun,
     kalaupun, kendatipun, maupun, meskipun, sekalipun (walaupun), sungguhpun, walaupun.$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:03.690$q$, $q$2026-12-08 23:34:03.690$q$),
(37, $q$9344f056-c0e6-438e-9a1f-48a7e9763f7d$q$, 9, $q$CALLOUT$q$, $q$Bedakan preposisi "di" dan imbuhan pasif "di-"! Jika menunjuk tempat/waktu dan dapat dijawab dengan "di mana/kapan" atau dipasangkan dengan "ke/dari", wajib PISAH (di samping, di antara, di luar). Jika membentuk kata kerja pasif dan bisa diubah ke aktif "meN-", wajib SERANGKAI (disampingkan, diantarai).$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:03.690$q$, $q$2026-12-08 23:34:03.690$q$),
(38, $q$07548bbd-63c8-4a1e-8bc0-90693715093b$q$, 9, $q$TEXT$q$, $q$Soal:
Manakah kalimat di bawah ini yang SELURUH ejaannya telah sesuai dengan kaidah EYD Edisi V?
A. Kerjasama antar negara di kawasan Pasifik dibahas dalam konferensi tingkat menteri tersebut.
B. Meskipun baru pasca operasi, beliau tetap menanda tangani surat pertanggungjawaban proyek.
C. Wisatawan yang menyeberangi Selat Bali gemar membeli oleh-oleh jeruk bali dan batik Cirebon.
D. Siapapun peserta yang hadir diwajibkan membawa kartu ujian ke dalam ruang laboratorium.
E. Artikel ilmiahnya dimuat dalam majalah "Sains Nasional" edisi Nopember tahun lalu.

Pembahasan:
1. Evaluasi A: salah pada "Kerjasama" (seharusnya "Kerja sama") dan "antar negara" (seharusnya serangkai "antarnegara").
2. Evaluasi B: salah pada "pasca operasi" (seharusnya "pascaoperasi") dan "menanda tangani" (mendapat awalan meN- dan akhiran -i, wajib serangkai "menandatangani").
3. Evaluasi C: "Selat Bali" (nama geografi + nama diri = kapital, benar), "jeruk bali" (nama jenis buah = kecil, benar), "batik Cirebon" (karya budaya khas daerah = Cirebon kapital, benar). Seluruh ejaan tepat!
4. Evaluasi D: salah pada "Siapapun" (seharusnya terpisah "Siapa pun").
5. Evaluasi E: nama majalah seharusnya dicetak miring (bukan tanda petik) dan "Nopember" tidak baku (baku: "November").
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:03.690$q$, $q$2026-12-08 23:34:03.690$q$),
(39, $q$a0ab2eb8-7941-4fec-ba83-c38fd094c772$q$, 10, $q$TEXT$q$, $q$Lebih dari separuh soal tanda baca di subtes PBM berpusat pada tanda koma (,). Tiga kaidah tanda koma yang paling sering diujikan adalah: pertama, tanda koma WAJIB dipakai jika anak kalimat mendahului induk kalimat ("Karena sampel terkontaminasi, eksperimen diulang"), tetapi TIDAK dipakai jika induk kalimat mendahului anak kalimat ("Eksperimen diulang karena sampel terkontaminasi"). Kedua, tanda koma WAJIB dipakai setelah konjungsi antarkalimat di awal kalimat (seperti "Oleh karena itu,", "Namun,", "Akan tetapi,", "Meskipun demikian,", "Jadi,"). Ketiga, dalam pemerincian tiga unsur atau lebih di bahasa Indonesia, tanda koma WAJIB diletakkan sebelum kata "dan" atau "atau" terakhir (komanya bersifat wajib: "nitrogen, fosfor, dan kalium").

Sebaliknya, waspadai tanda koma terlarang! Tanda koma TIDAK dipakai untuk memisahkan petikan langsung apabila petikan langsung tersebut berakhir dengan tanda tanya (?) atau tanda seru (!). Selain itu, jangan meletakkan tanda koma di antara Subjek yang panjang dan Predikat utamanya, serta jangan meletakkan koma sebelum kata hubung "bahwa", "karena", "agar", atau "sehingga" yang menghubungkan induk kalimat ke anak kalimat kecuali ada sisipan aposisi sebelumnya.

Selain tanda baca, penguasaan bentuk kata baku serapan KBBI adalah lumbung poin instan di PBM. Banyak kesalahan ejaan terjadi karena kebiasaan fonetik lisan, misalnya menulis "analisa" padahal bakunya "analisis" (akhiran Inggris -ysis diserap menjadi -isis: hipotesis, sintesis, diagnosis), atau menulis "resiko" padahal bakunya "risiko".$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:03.725$q$, $q$2026-12-08 23:34:03.725$q$),
(40, $q$de63f143-8042-453a-a581-68433f0aed72$q$, 10, $q$CODE$q$, $q$Aturan Tanda Koma Wajib vs Terlarang:
- WAJIB KOMA   : Anak kalimat, induk kalimat. ("Jika suhu naik, laju reaksi bertambah.")
- TANPA KOMA   : Induk kalimat + karena/agar/bahwa/jika/ketika + anak kalimat.
- WAJIB KOMA   : ..., tetapi ... | ..., melainkan ... | ..., sedangkan ...
- WAJIB KOMA   : Perincian >= 3 unsur: A, B, dan C.
- WAJIB KOMA   : Konjungsi antarkalimat: "Namun, ...", "Oleh sebab itu, ...", "Dengan demikian, ..."

30 Kata Baku KBBI Paling Sering Keluar di PBM:
analisis (bukan analisa)     | risiko (bukan resiko)        | praktik (bukan praktek)
apotek (bukan apotik)        | atlet (bukan atlit)          | sistem (bukan sistim)
ekstrem (bukan ekstrim)      | karier (bukan karir)         | konkret (bukan konkrit)
kualitas (bukan kwalitas)    | jadwal (bukan jadual)        | izin (bukan ijin)
nasihat (bukan nasehat)      | napas (bukan nafas)          | paham (bukan faham)
hierarki (bukan hirarki)     | standar (bukan standard)     | objek (bukan obyek)
subjek (bukan subyek)        | sekadar (bukan sekedar)      | cedera (bukan cidera)
cendekiawan (bukan cendikia) | autentik (bukan otentik)     | aktivitas (bukan aktifitas)$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:03.725$q$, $q$2026-12-08 23:34:03.725$q$),
(41, $q$d78975ae-6b1b-463e-b800-13c1ce716b2c$q$, 10, $q$CALLOUT$q$, $q$Trik cepat membedakan f/v menjadi p atau tetap f/v di KBBI: kata dasar berimbuhan Latin "-ivity" berubah menjadi "-ivitas" (pakai v: aktivitas, produktivitas, kreativitas), sedangkan kata sifat dasarnya berakhir "-if" (aktif, produktif, kreatif).$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:03.725$q$, $q$2026-12-08 23:34:03.725$q$),
(42, $q$927a1a33-5e93-441b-8f74-9dc533a533ce$q$, 10, $q$TEXT$q$, $q$Soal:
Perhatikan kalimat berikut: "Menurut hasil diagnosis dokter spesialis gizi itu bahwa defisiensi zat besi, asam folat dan vitamin B12 beresiko menurunkan konsentrasi belajar siswa."
Perbaikan yang paling tepat agar kalimat tersebut baku dan mematuhi EYD V adalah...
A. Menghilangkan kata "bahwa", memberi koma setelah "asam folat", dan mengubah "beresiko" menjadi "berisiko".
B. Menambahkan koma setelah kata "itu", mempertahankan "bahwa", dan mengubah "diagnosis" menjadi "diagnosa".
C. Mengubah kata "Menurut" menjadi "Berdasarkan", menambahkan koma sebelum "bahwa", dan mempertahankan "beresiko".
D. Menghilangkan kata "Menurut", menghapus kata "bahwa", dan mengubah "defisiensi" menjadi "defisiansi".
E. Menambahkan koma setelah "Menurut", memberi koma setelah "asam folat", dan mengubah "vitamin" menjadi "fitamin".

Pembahasan:
1. Cek struktur kalimat: kalimat diawali "Menurut hasil diagnosis..." (Keterangan) lalu langsung disambung "bahwa..." tanpa Subjek dan Predikat induk! Jika kata "Menurut" dipertahankan dengan koma ("Menurut hasil diagnosis dokter spesialis gizi itu, defisiensi... berisiko..."), maka kata "bahwa" wajib dihapus dan diberi koma setelah keterangan pembuka, ATAU periksa opsi yang tersedia.
2. Mari periksa detail ejaan dan tanda baca di kalimat: (a) perincian 3 unsur "zat besi, asam folat, dan vitamin B12" wajib memakai koma setelah "asam folat"; (b) kata tidak baku "beresiko" wajib diubah menjadi "berisiko" (kata dasar baku: risiko); (c) kehadiran "Menurut ... bahwa ..." secara bersamaan merusak kalimat. Jika "bahwa" dihilangkan dan diberi jeda/perbaikan struktur (serta pada Opsi A: menghilangkan "bahwa", memberi koma setelah "asam folat", dan mengubah "beresiko" menjadi "berisiko", dengan catatan koma setelah frasa keterangan "Menurut... itu," melengkapi struktur K, S-P-Pel).
3. Bandingkan dengan opsi B, C, D, E: B salah karena "diagnosa" tidak baku; C salah karena "beresiko" tidak baku; D salah karena "defisiansi" tidak baku; E salah karena "fitamin" tidak baku. Maka Opsi A adalah satu-satunya opsi yang memperbaiki ketiganya secara tepat.
Jawaban: A$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:03.725$q$, $q$2026-12-08 23:34:03.725$q$),
(43, $q$9d97c745-69f5-4d1d-85af-d52fdea3d23d$q$, 11, $q$TEXT$q$, $q$Sebuah kalimat dinyatakan efektif dalam ujian PBM apabila memenuhi empat pilar utama: kesepadanan struktur (memiliki minimal Subjek dan Predikat yang jelas), kehematan kata (bebas pleonasme/pemborosan), kesejajaran bentuk (paralelisme), dan kelogisan makna. Ketika soal menanyakan "Mengapa kalimat (4) tidak efektif?", lakukan pemeriksaan berurutan terhadap keempat pilar tersebut.

Pemborosan kata (pleonasme) sering bersembunyi dalam penggandaan penanda jamak ("para siswa-siswi", "banyak desa-desa", "beberapa faktor-faktor") atau penyandingan dua kata bersinonim ("agar supaya", "adalah merupakan", "sangat ... sekali", "mulai sejak", "saling bantu-membantu"). Cukup pilih salah satu penanda saja, misalnya "para siswa" atau "siswa-siswi", dan "saling membantu" atau "bantu-membantu".

Kesejajaran bentuk (paralelisme) menuntut setiap unsur dalam perincian yang dihubungkan kata "dan", "atau", maupun "serta" memiliki kelas kata dan pola imbuhan yang seragam. Jika unsur pertama berupa verba aktif berawalan meN- ("mengumpulkan data"), maka unsur kedua dan ketiga juga harus berupa verba aktif berawalan meN- ("mengolah statistik, dan menyusun simpulan"), tidak boleh tiba-tiba berubah menjadi pasif di- atau nomina peN-an ("pengolahan statistik, dan disusunnya simpulan"). Terakhir, kelogisan makna sering dilanggar pada kalimat seperti "Waktu dan tempat kami persilakan" (yang dipersilakan seharusnya pembicaranya, bukan waktu dan tempat) atau "Untuk mempersingkat waktu" (waktu tidak bisa disingkat, yang tepat "Untuk menghemat waktu").$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:03.789$q$, $q$2026-12-08 23:34:03.789$q$),
(44, $q$23a886cd-fc63-4fd1-8479-030bb99afc71$q$, 11, $q$CODE$q$, $q$4 Pilar Audit Kalimat Efektif:
1. KESEPADANAN (S + P wajib jelas):
   - SALAH : Bagi peserta yang terlambat dilarang masuk. (Subjek hilang karena kata "Bagi")
   - BENAR : Peserta yang terlambat dilarang masuk.

2. KEHEMATAN (Bebas Pleonasme & Hipernim-Hiponim ganda):
   - SALAH : Para peneliti-peneliti saling tukar-menukar sampel burung merpati.
   - BENAR : Para peneliti saling menukar sampel merpati.

3. PARALELISME (Imbuhan sejenis dalam perincian):
   - SALAH : Tahap riset meliputi pengumpulan sampel, menguji reagen, dan pencatatan pH.
   - BENAR : Tahap riset meliputi pengumpulan sampel, pengujian reagen, dan pencatatan pH.

4. KELOGISAN MAKNA:
   - SALAH : Pencuri berhasil ditangkap polisi. (Masak pencuri "berhasil" ditangkap?)
   - BENAR : Polisi berhasil menangkap pencuri. / Pencuri tertangkap oleh polisi.$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:03.789$q$, $q$2026-12-08 23:34:03.789$q$),
(45, $q$3a5293c3-8527-49d1-a3f2-203e952c7a8a$q$, 11, $q$CALLOUT$q$, $q$Waspadai penyebutan hipernim bersama hiponimnya secara mubazir! Menulis "warna merah", "bunga mawar", atau "pohon beringin" terkadang masih berterima dalam konteks pembeda tertentu, tetapi menulis "Naik ke atas", "Mundur ke belakang", dan "Sejak dari tahun 2020" selalu dinilai tidak efektif di PBM.$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:03.789$q$, $q$2026-12-08 23:34:03.789$q$),
(46, $q$c35b50cf-9820-4f9f-9ce2-c95d779682c1$q$, 11, $q$TEXT$q$, $q$Soal:
Perhatikan kalimat berikut: "(1) Dalam lokakarya konservasi pesisir tersebut membahas pemetaan hutan mangrove, penanaman bibit bakau, dan memberdayakan masyarakat nelayan."
Perbaikan yang tepat agar kalimat (1) menjadi kalimat efektif adalah...
A. Menghapus kata "Dalam" dan mengubah "memberdayakan" menjadi "pemberdayaan".
B. Menambahkan kata "para" sebelum "masyarakat" dan mengubah "membahas" menjadi "dibahas".
C. Mengubah "pemetaan" menjadi "memetakan" tetapi tetap mempertahankan kata "Dalam".
D. Menghapus kata "tersebut" dan mengganti "dan" dengan "maupun".
E. Mengubah "membahas" menjadi "dibahas" dan mengubah "penanaman" menjadi "menanam".

Pembahasan:
1. Cek Kesepadanan: kalimat diawali preposisi "Dalam" sehingga "Dalam lokakarya konservasi pesisir tersebut" berubah menjadi Keterangan, akibatnya predikat aktif "membahas" tidak memiliki Subjek! Solusi pertama: hapus kata "Dalam" (atau ubah predikat menjadi pasif "dibahas").
2. Cek Paralelisme pada objek perincian: unsur 1 = "pemetaan..." (peN-an), unsur 2 = "penanaman..." (peN-an), unsur 3 = "memberdayakan..." (meN-kan, tidak sejajar!). Agar sejajar dengan nomina peN-an, ubah "memberdayakan" menjadi "pemberdayaan".
3. Gabungan kedua perbaikan itu ada secara presisi pada Opsi A: "Lokakarya konservasi pesisir tersebut membahas pemetaan hutan mangrove, penanaman bibit bakau, dan pemberdayaan masyarakat nelayan."
Jawaban: A$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:03.789$q$, $q$2026-12-08 23:34:03.789$q$),
(47, $q$fc458313-32ce-426c-9556-de19f34a5e78$q$, 12, $q$TEXT$q$, $q$Soal pengisian kata hubung rumpang dan kalimat sumbang di PBM menguji pemahaman atas posisi sintaksis konjungsi serta logika hubungan antaride. Kesalahan paling fatal adalah menukar konjungsi intrakalimat (penghubung klausa di dalam satu kalimat) dengan konjungsi antarkalimat (penghubung kalimat baru dengan kalimat sebelumnya).

Konjungsi koordinatif intrakalimat seperti "dan", "tetapi", "melainkan", "sedangkan", serta "sehingga" TIDAK BOLEH diletakkan di awal kalimat baru setelah tanda titik! Jika penulis ingin memulai kalimat baru yang menyatakan pertentangan, gunakan konjungsi antarkalimat "Namun," atau "Akan tetapi,". Jika ingin memulai kalimat baru yang menyatakan akibat/simpulan, gunakan "Oleh karena itu,", "Oleh sebab itu,", atau "Dengan demikian," (bukan memulai kalimat dengan "Sehingga..." atau "Maka dari itu..." yang tidak baku).

Perhatikan pula konjungsi korelatif (berpasangan tetap): "tidak ..., tetapi ...", "bukan ..., melainkan ...", "baik ... maupun ...", dan "entah ... entah ...". Kata "tidak" berpasangan dengan "tetapi" untuk menyangkal verba/adjektiva, sedangkan "bukan" berpasangan dengan "melainkan" untuk menyangkal nomina. Dalam mengevaluasi kepaduan paragraf (mencari kalimat sumbang/tidak padu), tentukan dulu satu topik mikro paragraf dari kalimat utama, lalu cari satu kalimat yang tiba-tiba melompat membicarakan aspek di luar topik mikro tersebut meskipun masih menyebut kata kunci yang sama.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:03.817$q$, $q$2026-12-08 23:34:03.817$q$),
(48, $q$dfc059a4-f9aa-4c79-91c0-b89034e638e9$q$, 12, $q$CODE$q$, $q$Peta Konjungsi Wajib Hafal PBM:
1. INTRAKALIMAT (Di tengah kalimat, TIDAK BOLEH di awal kalimat):
   - Pertentangan : ..., tetapi ... | ..., sedangkan ... | ..., melainkan ...
   - Akibat/Hasil : ... sehingga ... (tanpa koma sebelumnya)
   - Sebab/Alasan : ... karena ... (boleh di awal jika bentuknya Anak Kalimat, Induk Kalimat)

2. ANTARKALIMAT (Wajib di AWAL kalimat baru + diikuti tanda KOMA):
   - Pertentangan : Namun, ... | Akan tetapi, ... | Biarpun demikian, ...
   - Penguatan    : Bahkan, ... | Selain itu, ... | Lebih lanjut, ...
   - Akibat/Simpul: Oleh karena itu, ... | Dengan demikian, ... | Akibatnya, ...
   - Kebalikan    : Sebaliknya, ...

3. KORELATIF (Pasangan Tidak Boleh Ditukar):
   - tidak ... tetapi ...     (untuk verba/adjektiva: tidak tidur, tetapi belajar)
   - bukan ... melainkan ...  (untuk nomina: bukan bakteri, melainkan virus)
   - baik ... maupun ...      (BUKAN "baik ... ataupun ...")$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:03.817$q$, $q$2026-12-08 23:34:03.817$q$),
(49, $q$9b34eda9-b2da-4a37-a0bf-6e3390fae47f$q$, 12, $q$CALLOUT$q$, $q$Jangan pernah tertipu oleh kalimat "Namun demikian, ..."! Frasa "Namun demikian" adalah bentuk kontaminasi (rancu) dari "Namun," dan "Meskipun demikian,". Di soal PBM, pilihlah salah satu: "Namun," atau "Meskipun demikian,".$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:03.817$q$, $q$2026-12-08 23:34:03.817$q$),
(50, $q$7624441a-a57d-4250-8346-dbecdd7c94cd$q$, 12, $q$TEXT$q$, $q$Soal:
Bacalah kutipan berikut:
"(1) Penggunaan plastik biodegradable berbahan pati singkong dinilai mampu menekan akumulasi limbah kemasan sekali pakai di tempat pembuangan akhir. (2) [ ... ], proses penguraian plastik jenis ini tetap membutuhkan suhu kompos industri di atas 50 derajat Celsius agar terdegradasi sempurna. (3) Plastik ini bukan terbuat dari polimer minyak bumi, [ ... ] dari polisakarida nabati terbarukan."
Pasangan konjungsi yang paling tepat untuk mengisi bagian rumpang pada kalimat (2) dan (3) adalah...
A. Namun ; tetapi
B. Oleh karena itu ; melainkan
C. Akan tetapi ; melainkan
D. Namun demikian ; tetapi
E. Sebaliknya ; sedangkan

Pembahasan:
1. Analisis hubungan kalimat (1) dan (2): kalimat (1) memaparkan keunggulan plastik biodegradable, sedangkan kalimat (2) memberikan catatan syarat/keterbatasannya. Hubungannya adalah pertentangan antarkalimat di awal kalimat (2), sehingga pilihannya adalah "Namun" atau "Akan tetapi" (eliminasi B, D karena "Namun demikian" rancu, dan E karena bukan kebalikan mutlak).
2. Analisis kalimat (3): terdapat penanda korelatif "bukan terbuat dari polimer minyak bumi, [ ... ] dari polisakarida nabati". Kata ingkar "bukan" wajib berpasangan dengan "melainkan" (bukan "tetapi").
3. Maka pasangan yang tepat secara sintaksis dan semantis adalah "Akan tetapi" dan "melainkan".
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:03.817$q$, $q$2026-12-08 23:34:03.817$q$);
INSERT INTO "lesson_content_blocks" ("id", "uuid", "lesson_id", "block_type", "text_content", "media_url", "caption", "order_index", "created_at", "updated_at") VALUES
(51, $q$2a93cf68-86f8-4a76-b7a7-7bc752159421$q$, 13, $q$TEXT$q$, $q$Subtes Pengetahuan Kuantitatif (PK) dirancang untuk diselesaikan rata-rata dalam 90 detik per soal. Oleh sebab itu, soal aljabar di PK hampir tidak pernah menghendaki peserta menghitung angka puluhan ribu secara manual, melainkan menguji kelincahan memfaktorkan identitas aljabar seperti selisih dua kuadrat a^2 - b^2 = (a - b)(a + b), kuadrat sempurna (a +- b)^2, serta jumlah/selisih pangkat tiga.

Pada topik persamaan kuadrat ax^2 + bx + c = 0 dengan akar-akar x1 dan x2, biasakan langsung menggunakan Teorema Vieta: x1 + x2 = -b/a dan x1 * x2 = c/a tanpa perlu mencari nilai masing-masing akar lewat rumus ABC. Dengan dua nilai dasar tersebut, ekspresi simetris seperti x1^2 + x2^2, 1/x1 + 1/x2, maupun |x1 - x2| dapat dihitung seketika.

Untuk persamaan eksponen dan logaritma dasar di PK, selalu samakan basis ke bilangan prima terkecil (2, 3, 5, atau 7). Waspadai kasus khusus persamaan berbentuk f(x)^g(x) = 1: selain kemungkinan pangkat g(x) = 0 (dengan syarat f(x) != 0), jangan lupakan kemungkinan basis f(x) = 1 atau basis f(x) = -1 dengan pangkat g(x) bernilai genap!$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:03.882$q$, $q$2026-12-08 23:34:03.882$q$),
(52, $q$31b9e9e1-2acc-41ba-ba07-81d7700338a5$q$, 13, $q$CODE$q$, $q$Identitas Aljabar Penghemat Waktu:
- a^2 - b^2   = (a - b)(a + b)
- a^2 + b^2   = (a + b)^2 - 2ab  = (a - b)^2 + 2ab
- (a + b)^2 - (a - b)^2 = 4ab
- a^3 + b^3   = (a + b)(a^2 - ab + b^2) = (a + b)^3 - 3ab(a + b)
- a^3 - b^3   = (a - b)(a^2 + ab + b^2)

Teorema Vieta (ax^2 + bx + c = 0, akar x1 dan x2):
- x1 + x2     = -b / a
- x1 * x2     =  c / a
- |x1 - x2|   = sqrt(D) / |a|, dengan D = b^2 - 4ac
- Syarat 2 akar real berbeda: D > 0 | menyinggung/kembar: D = 0 | definit positif: a > 0 dan D < 0$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:03.882$q$, $q$2026-12-08 23:34:03.882$q$),
(53, $q$2b2ef56a-c618-4601-9c98-5fc79665d996$q$, 13, $q$CALLOUT$q$, $q$Saat melihat hitungan angka raksasa seperti (2026^2 - 2024^2) / 4050, dilarang keras mengkuadratkan 2026! Ubah langsung ke (2026 - 2024)(2026 + 2024) / 4050 = (2 * 4050) / 4050 = 2 dalam 5 detik.$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:03.882$q$, $q$2026-12-08 23:34:03.882$q$),
(54, $q$97539753-e8d7-422d-9909-173eaa0ef79c$q$, 13, $q$TEXT$q$, $q$Soal:
Diketahui bilangan real positif a dan b memenuhi sistem persamaan a + b = 7 dan a^2 + b^2 = 29. Nilai dari a^3 + b^3 adalah...
A. 133
B. 147
C. 196
D. 203
E. 238

Pembahasan:
1. Cari nilai perkalian ab terlebih dahulu menggunakan identitas a^2 + b^2 = (a + b)^2 - 2ab.
2. Substitusikan data soal: 29 = 7^2 - 2ab -> 29 = 49 - 2ab -> 2ab = 20 -> ab = 10.
3. Gunakan identitas jumlah pangkat tiga: a^3 + b^3 = (a + b)^3 - 3ab(a + b).
4. Substitusikan a + b = 7 dan ab = 10: a^3 + b^3 = 7^3 - 3(10)(7) = 343 - 210 = 133.
Jawaban: A$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:03.882$q$, $q$2026-12-08 23:34:03.882$q$),
(55, $q$a9c26d30-209b-405d-8684-b7d68d457c29$q$, 14, $q$TEXT$q$, $q$Pada soal fungsi komposisi (f o g)(x) = f(g(x)) dan fungsi invers f^(-1)(x), trik tercepat ketika soal hanya menanyakan nilai di satu titik angka (misalnya f^(-1)(5)) adalah menggunakan sifat kebalikan: f^(-1)(b) = a jika dan hanya jika f(a) = b. Dengan sifat ini, Anda tidak perlu menurunkan rumus umum f^(-1)(x) terlebih dahulu, cukup samakan rumus f(x) dengan angka 5 lalu cari nilai x yang memenuhi.

Apabila soal memberikan fungsi komposisi berbentuk f(2x - 3) = 4x + 7 dan menanyakan f(5), jangan membuang waktu mencari rumus umum f(x). Cukup samakan isi di dalam kurung: 2x - 3 = 5 -> 2x = 8 -> x = 4, kemudian substitusikan x = 4 ke ruas kanan: f(5) = 4(4) + 7 = 23.

Pada pertidaksamaan pecahan P(x)/Q(x) <= 0, aturan paling krusial adalah DILARANG mengalikan silang penyebut Q(x) ke ruas kanan karena tanda positif/negatif Q(x) belum diketahui! Pindahkan seluruh suku ke ruas kiri, samakan penyebut hingga menjadi satu pecahan tunggal, faktorkan pembilang dan penyebut, lalu gambarkan garis bilangan tanda (+ / -). Ingat bahwa pembuat nol dari penyebut SELALU berlubang terbuka (tidak boleh ikut tanda sama dengan, Q(x) != 0) agar pecahan tetap terdefinisi.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:03.923$q$, $q$2026-12-08 23:34:03.923$q$),
(56, $q$5310997d-0299-43d1-ab8a-bff33638a003$q$, 14, $q$CODE$q$, $q$Sifat Cepat Fungsi & Invers:
- f(a) = b  <==>  f^(-1)(b) = a
- (f o g)^(-1)(x) = (g^(-1) o f^(-1))(x)  [Urutan dibalik!]
- Invers Fungsi Pecahan Linear: f(x) = (ax + b)/(cx + d)  ==>  f^(-1)(x) = (-dx + b)/(cx - a)
  (Tukar posisi & tanda koefisien a dan d saja!)

Pertidaksamaan Pecahan & Nilai Mutlak:
- f(x)/g(x) <= 0  ==> Cari pembuat nol f(x)=0 dan g(x)=0, uji garis bilangan, WAJIB g(x) != 0.
- |u| < a (a > 0) ==> -a < u < a
- |u| > a (a > 0) ==> u < -a  ATAU  u > a
- |u| < |v|       ==> (u - v)(u + v) < 0  (kuadratkan lalu faktorkan selisih kuadrat!)$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:03.923$q$, $q$2026-12-08 23:34:03.923$q$),
(57, $q$cf5b4812-0af9-4bb4-b0d1-679cb061b799$q$, 14, $q$CALLOUT$q$, $q$Ketika menyelesaikan pertidaksamaan pecahan (x - 4)/(x + 2) <= 1, jangan sekali-kali menulis x - 4 <= x + 2! Cara itu menghilangkan seluruh selang solusi untuk x < -2. Wajib ubah menjadi (x - 4)/(x + 2) - 1 <= 0 terlebih dahulu.$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:03.923$q$, $q$2026-12-08 23:34:03.923$q$),
(58, $q$599d0a3c-acdb-48eb-b923-1475faf3ce38$q$, 14, $q$TEXT$q$, $q$Soal:
Diketahui fungsi g(x) = (2x + 1)/(x - 3) untuk x != 3 dan komposisi (f o g)(x) = 3x - 2. Nilai dari f^(-1)(10) adalah...
A. 3
B. 4
C. 7
D. 9
E. 11

Pembahasan:
1. Gunakan sifat dasar fungsi invers: f^(-1)(10) = k jika dan hanya jika f(k) = 10.
2. Dari persamaan komposisi f(g(x)) = 3x - 2, samakan ruas kanan dengan 10: 3x - 2 = 10 -> 3x = 12 -> x = 4 (memenuhi syarat domain x != 3).
3. Substitusikan x = 4 ke dalam g(x): g(4) = (2(4) + 1)/(4 - 3) = 9/1 = 9.
4. Karena f(g(4)) = 10 dan g(4) = 9, maka f(9) = 10, sehingga f^(-1)(10) = 9.
Jawaban: D$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:03.923$q$, $q$2026-12-08 23:34:03.923$q$),
(59, $q$35fbc270-87ee-4a25-8b0d-0dd6cbcbd796$q$, 15, $q$TEXT$q$, $q$Soal geometri di Pengetahuan Kuantitatif jarang menuntut trigonometri rumit; mayoritas bertumpu pada sifat sudut garis sejajar, kesebangunan segitiga, tripel Pythagoras, dan perbandingan luas segitiga yang berbagi tinggi yang sama. Dua segitiga dinyatakan sebangun apabila memiliki minimal dua pasang sudut yang sama besar (kriteria Sudut-Sudut). Begitu kesebangunan terbukti, rasio seluruh sisi yang bersesuaian bernilai konstan k, sedangkan rasio luas kedua segitiga tersebut menjadi kuadratnya, yakni k^2.

Prinsip kedua yang sangat ampuh untuk mencari luas daerah terarsir di dalam persegi, jajargenjang, atau trapesium adalah Teorema Rasio Alas: dua segitiga yang memiliki puncak yang sama (atau tinggi yang sama terhadap satu garis lurus) memiliki perbandingan luas yang sama persis dengan perbandingan panjang alasnya. Prinsip ini memungkinkan kita memecah bangun datar kompleks menjadi potongan-potongan rasio luas tanpa perlu mengetahui panjang tinggi dalam satuan sentimeter.

Pada lingkaran, kuasai hubungan sudut pusat dan sudut keliling yang menghadap busur yang sama: besar sudut pusat selalu dua kali besar sudut keliling. Khusus sudut keliling yang menghadap diameter lingkaran, besarnya selalu siku-siku (90 derajat), sehingga segitiga di dalamnya otomatis mematuhi Teorema Pythagoras.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:03.984$q$, $q$2026-12-08 23:34:03.984$q$),
(60, $q$677d3c6a-cb4f-425c-9cf0-8cf0728b4773$q$, 15, $q$IMAGE$q$, NULL, $q$/diagrams/geometri-kesebangunan.svg$q$, $q$Proporsi sisi bersesuaian dan rasio luas k kuadrat pada kesebangunan segitiga garis sejajar$q$, 2, $q$2026-12-08 23:34:03.984$q$, $q$2026-12-08 23:34:03.984$q$),
(61, $q$4f0d7376-b1ce-4a67-ad38-17cb8a4d91f3$q$, 15, $q$CODE$q$, $q$1. Kesebangunan Segitiga (DE sejajar BC pada segitiga ABC):
   - AD / AB = AE / AC = DE / BC = k
   - Luas(ADE) / Luas(ABC) = k^2
   - Luas Trapesium BDEC   = (1 - k^2) * Luas(ABC)

2. Segitiga Jam Pasir (AB sejajar CD, diagonal AC dan BD berpotongan di O):
   - AO / OC = BO / OD = AB / CD = k
   - Luas(AOB) : Luas(BOC) : Luas(COD) : Luas(AOD) = k^2 : k : 1 : k

3. Tripel Pythagoras Wajib Hafal:
   (3, 4, 5) | (5, 12, 13) | (8, 15, 17) | (7, 24, 25) | (9, 40, 41) beserta kelipatannya$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 3, $q$2026-12-08 23:34:03.984$q$, $q$2026-12-08 23:34:03.984$q$),
(62, $q$324b1be4-0249-4479-a81d-247e4826096b$q$, 15, $q$CALLOUT$q$, $q$Hati-hati saat menulis perbandingan garis sejajar di dalam segitiga! Rasio sisi alas DE / BC sama dengan AD / AB (sisi kecil dibagi sisi TOTAL utuh), BUKAN AD / DB (sisi atas dibagi potongan sisa bawah).$q$, NULL, $q$TIP$q$, 4, $q$2026-12-08 23:34:03.984$q$, $q$2026-12-08 23:34:03.984$q$),
(63, $q$87ff2b28-b6c8-4be1-819a-7a164865308e$q$, 15, $q$TEXT$q$, $q$Soal:
Pada segitiga ABC, titik D terletak pada sisi AB dan titik E terletak pada sisi AC sehingga ruas garis DE sejajar dengan BC. Diketahui perbandingan AD : DB = 2 : 3. Jika luas trapesium BDEC adalah 63 cm^2, maka luas segitiga ABC seluruhnya adalah...
A. 75 cm^2
B. 84 cm^2
C. 90 cm^2
D. 98 cm^2
E. 105 cm^2

Pembahasan:
1. Karena AD : DB = 2 : 3, maka perbandingan sisi segitiga kecil ADE terhadap segitiga utuh ABC adalah k = AD / AB = 2 / (2 + 3) = 2/5.
2. Perbandingan luas segitiga sebangun adalah kuadrat rasio sisinya: Luas(ADE) / Luas(ABC) = k^2 = (2/5)^2 = 4/25.
3. Artinya, jika Luas(ABC) = 25 bagian, maka Luas(ADE) = 4 bagian, sehingga sisa luas trapesium BDEC = 25 - 4 = 21 bagian.
4. Diketahui 21 bagian = 63 cm^2, sehingga 1 bagian = 3 cm^2. Maka Luas(ABC) = 25 * 3 = 75 cm^2.
Jawaban: A$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 5, $q$2026-12-08 23:34:03.984$q$, $q$2026-12-08 23:34:03.984$q$),
(64, $q$950f1f93-2f8a-4770-b747-0527287b1771$q$, 16, $q$TEXT$q$, $q$Dua format soal khas Pengetahuan Kuantitatif SNBT adalah Kecukupan Data (memutuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan) serta Perbandingan Kuantitas P dan Q. Pada soal Kecukupan Data, tujuan Anda BUKAN menghitung jawaban akhir hingga tuntas, melainkan memeriksa apakah data yang diberikan menghasilkan SATU jawaban tunggal yang pasti (unik).

Prosedur baku Kecukupan Data wajib disiplin: uji Pernyataan (1) SENDIRIAN sambil menutup total Pernyataan (2). Ingat bahwa informasi di Pernyataan (2) tidak boleh bocor ke pikiran Anda saat menguji Pernyataan (1)! Selanjutnya, uji Pernyataan (2) SENDIRIAN sambil melupakan Pernyataan (1). Hanya jika masing-masing pernyataan gagal secara terpisah, barulah Anda menggabungkan Pernyataan (1) dan (2) secara bersamaan untuk mengecek apakah pilihannya C (bersama-sama cukup) atau E (bersama-sama tetap tidak cukup).

Jebakan nomor satu di Kecukupan Data dan Perbandingan P-Q adalah asumsi domain bilangan! Jika soal hanya menyebut "x adalah bilangan real" atau bahkan tidak menyebut jenis bilangan sama sekali, Anda WAJIB menguji angka negatif, angka nol, dan pecahan (seperti 1/2), bukan hanya bilangan bulat positif. Selain itu, pada pertanyaan kecukupan data berjenis Ya/Tidak (misalnya "Apakah x > 0?"), apabila Pernyataan (1) membuktikan bahwa x PASTI negatif (sehingga jawabannya pasti "Tidak"), maka Pernyataan (1) sudah dinyatakan CUKUP karena memberikan kepastian tunggal.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.022$q$, $q$2026-12-08 23:34:04.022$q$),
(65, $q$bd34c796-7805-4229-b00d-48864bf6f1fe$q$, 16, $q$CODE$q$, $q$Kode Opsi Baku Kecukupan Data SNBT:
A : Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.
B : Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.
C : DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan saja tidak cukup.
D : Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.
E : Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.

Protokol Uji Angka Ekstrem Perbandingan P vs Q (Metode ZONF):
- Z (Zero)     : Uji x = 0
- O (One)      : Uji x = 1 dan x = -1
- N (Negative) : Uji bilangan negatif besar, misal x = -2
- F (Fraction) : Uji pecahan di antara 0 dan 1, misal x = 1/2$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:04.022$q$, $q$2026-12-08 23:34:04.022$q$),
(66, $q$6b20520f-0148-4d83-a22c-30c5d50be6f4$q$, 16, $q$CALLOUT$q$, $q$Dari persamaan x^2 = 9, nilai x memiliki DUA kemungkinan (+3 atau -3), sehingga pernyataan "x^2 = 9" TIDAK CUKUP untuk menentukan nilai tunggal 2x + 1. Namun, pernyataan "x^2 = 9" SUDAH CUKUP untuk menjawab berapa nilai x^4 + 5 karena (+3)^4 dan (-3)^4 menghasilkan nilai tunggal yang sama!$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:04.022$q$, $q$2026-12-08 23:34:04.022$q$),
(67, $q$e5f228ea-5156-4975-8c3b-dad99312be22$q$, 16, $q$TEXT$q$, $q$Soal:
Berapakah nilai dari x + y untuk bilangan real x dan y?
Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) x^2 - y^2 = 24 dan x - y = 3
(2) 2x + 2y + 5 = 21

A. Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.
B. Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.
C. DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan saja tidak cukup.
D. Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.
E. Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.

Pembahasan:
1. Uji Pernyataan (1) saja: diketahui x^2 - y^2 = 24 dan x - y = 3. Faktorkan persamaan pertama menjadi (x - y)(x + y) = 24. Karena x - y = 3 (bukan nol), maka 3(x + y) = 24 -> x + y = 8 (nilai tunggal dan pasti). Jadi Pernyataan (1) SAJA cukup.
2. Uji Pernyataan (2) saja (tutup Pernyataan 1): diketahui 2x + 2y + 5 = 21 -> 2(x + y) = 16 -> x + y = 8 (meskipun nilai x dan y masing-masing tidak diketahui, nilai gabungan x + y tunggal dan pasti!). Jadi Pernyataan (2) SAJA juga cukup.
3. Karena masing-masing pernyataan secara mandiri sudah cukup menjawab pertanyaan, pilihannya adalah D.
Jawaban: D$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:04.022$q$, $q$2026-12-08 23:34:04.022$q$),
(68, $q$b5832e5c-06ce-4e46-b621-b128bf5b3874$q$, 17, $q$TEXT$q$, $q$Subtes Literasi dalam Bahasa Indonesia tidak lagi menanyakan ejaan mekanis seperti PBM, melainkan menguji pemahaman mendalam atas wacana utuh sepanjang 3 hingga 5 paragraf. Strategi membaca paling efisien adalah membaca pertanyaan terlebih dahulu selama 5 detik sebelum menyentuh teks, sehingga mata Anda memiliki radar yang jelas saat memindai bacaan.

Untuk menentukan gagasan utama sebuah paragraf atau keseluruhan wacana, bedakan kalimat utama dari kalimat penjelas. Kalimat penjelas biasanya ditandai oleh angka statistik rinci, contoh kasus spesifik ("misalnya", "seperti"), kutipan narasumber, atau kata tunjuk rujukan balik ("hal tersebut", "kondisi ini", "mereka"). Gagasan utama sebuah bacaan multiparagraf harus merangkum benang merah seluruh paragraf: opsi yang terlalu sempit (hanya merangkum paragraf ke-3 saja) atau terlalu lebar (melampaui cakupan teks) wajib dieliminasi.

Ketika soal menanyakan simpulan tersirat (implisit), pegang teguh prinsip kesetiaan pada teks: simpulan yang benar harus diturunkan langsung dari fakta di dalam bacaan tanpa memasukkan opini pribadi atau asumsi luar teks. Waspadai opsi pengecoh yang menggunakan kata mutlak ekstrem seperti "seluruhnya", "satu-satunya penyebab", "tidak pernah", atau "pasti menggantikan total" padahal teks aslinya menggunakan bahasa terukur seperti "cenderung", "berpotensi", atau "salah satu faktor".$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.101$q$, $q$2026-12-08 23:34:04.101$q$),
(69, $q$b5f9943e-34ed-4202-896a-6994f3f7a917$q$, 17, $q$CODE$q$, $q$Filter 3 Langkah Gagasan Utama & Simpulan Wacana:
1. UJI CAKUPAN : Terlalu sempit (cuma 1 paragraf)? -> CORET.
                 Terlalu luas (di luar bahasan teks)? -> CORET.
2. UJI DIKSI   : Mengandung klaim ekstrem ("satu-satunya", "selalu", "mustahil")
                 yang tidak tertulis di teks? -> CORET.
3. TUJUAN TEKS :
   - Teks Eksposisi/Sains : "Memaparkan mekanisme / menjelaskan dampak X terhadap Y"
   - Teks Argumentasi     : "Meyakinkan pembaca perlunya kebijakan X berdasarkan bukti Y"
   - Teks Deskripsi/Naratif: "Menggambarkan kondisi/pengalaman subjek X"$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:04.101$q$, $q$2026-12-08 23:34:04.101$q$),
(70, $q$3e5fac71-a3f9-4571-b6d5-52b131617d70$q$, 17, $q$CALLOUT$q$, $q$Jika kalimat pertama sebuah paragraf disusul oleh kalimat kedua yang diawali kata pertentangan ("Namun,", "Akan tetapi,", "Sebaliknya,"), maka gagasan utama paragraf tersebut hampir selalu bergeser ke kalimat kedua setelah kata pertentangan itu!$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:04.101$q$, $q$2026-12-08 23:34:04.101$q$),
(71, $q$81c2d022-3c19-48c7-8f94-3494c55c28b0$q$, 17, $q$TEXT$q$, $q$Soal:
Bacalah kutipan berikut:
"Selama puluhan tahun, restorasi terumbu karang mengandalkan transplantasi fragmen karang secara manual yang memakan biaya besar dan cakupan areanya terbatas. Namun, riset akustik kelautan terbaru menunjukkan bahwa pemutaran rekaman suara ekosistem karang sehat melalui pengeras suara bawah air mampu menarik dua kali lebih banyak larva ikan dan invertebrata untuk menetap di terumbu yang rusak. Kehadiran biota muda ini mempercepat pembersihan alga pengganggu sehingga koloni karang baru dapat tumbuh alami."
Gagasan pokok kutipan di atas adalah...
A. Tingginya biaya transplantasi fragmen terumbu karang secara manual di berbagai perairan.
B. Peran ikan pemakan alga sebagai satu-satunya penentu keberhasilan pemulihan terumbu karang.
C. Pemanfaatan pengayaan akustik bawah air untuk mempercepat pemulihan alami ekosistem terumbu karang.
D. Penurunan populasi larva ikan dan invertebrata akibat kebisingan kapal di laut lepas.
E. Penggantian seluruh metode transplantasi karang manual oleh teknologi pengeras suara bawah air.

Pembahasan:
1. Kalimat pertama adalah pengantar latar belakang masalah lama, lalu kalimat kedua diawali kata "Namun," yang menggeser fokus utama paragraf ke temuan pengayaan akustik bawah air, diikuti kalimat ketiga yang menjelaskan mekanisme pemulihannya.
2. Eliminasi A (terlalu sempit, hanya kalimat pertama), B (ekstrem "satu-satunya"), D (tidak dibahas kebisingan kapal), dan E (ekstrem "penggantian seluruh metode", tidak diklaim di teks).
3. Opsi C merangkum inti kalimat kedua dan ketiga secara akurat dan proporsional.
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:04.101$q$, $q$2026-12-08 23:34:04.101$q$),
(72, $q$f815d262-52c9-424f-b1a9-ba95f99ac386$q$, 18, $q$TEXT$q$, $q$Tipe soal penalaran kritis yang paling menantang di Literasi Bahasa Indonesia dan Penalaran Umum adalah mengevaluasi argumen seorang ahli di dalam wacana: manakah fakta baru yang PALING MEMPERKUAT atau PALING MEMPERLEMAH klaim peneliti tersebut? Untuk menjawabnya secara objektif, kita harus mengurai argumen menjadi tiga komponen: Klaim (kesimpulan yang diperjuangkan), Bukti/Data (fakta yang diajukan), dan Asumsi Penghubung (jembatan tak tertulis antara bukti dan klaim).

Sebuah pernyataan baru akan MEMPERKUAT argumen apabila pernyataan tersebut mengonfirmasi asumsi penghubung, memberikan data empiris sejalan pada sampel representatif, atau menutup kemungkinan adanya faktor penyebab alternatif (variabel pengganggu). Sebaliknya, sebuah pernyataan baru akan MEMPERLEMAH argumen apabila menunjukkan adanya penyebab lain di balik data tersebut (korelasi bukan kausalitas), membuktikan bahwa sampelnya bias, atau menunjukkan bahwa efek yang diklaim tetap terjadi meskipun faktor penyebabnya dihilangkan.

Perhatikan perbedaan antara "memperlemah argumen" dan "sekadar tidak relevan". Opsi yang membicarakan topik sampingan (misalnya harga alat laboratorium ketika klaimnya membahas efektivitas biologis vaksin) berstatus tidak relevan dan bukan pelemah argumen yang valid.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.146$q$, $q$2026-12-08 23:34:04.146$q$),
(73, $q$6b0a06eb-edde-4d20-89d1-3e5122dcbfb1$q$, 18, $q$IMAGE$q$, NULL, $q$/diagrams/wacana-struktur-argumen.svg$q$, $q$Skema pembedahan Bukti, Asumsi Penghubung, dan Klaim dalam mengevaluasi argumen wacana$q$, 2, $q$2026-12-08 23:34:04.146$q$, $q$2026-12-08 23:34:04.146$q$),
(74, $q$c8372644-9ad8-4308-85ea-0bfae5e66647$q$, 18, $q$CODE$q$, $q$Anatomi Evaluasi Argumen Kritis:
[Bukti Data X]  +  (Asumsi Tersembunyi: Tidak ada variabel pengganggu Z)  ===>  [Klaim: X menyebabkan Y]

Cara MEMPERKUAT Klaim "X menyebabkan Y":
- Tunjukkan saat X ditingkatkan, Y konsisten naik pada kelompok kontrol terukur.
- Tunjukkan variabel pengganggu Z sudah dikendalikan / tidak berpengaruh.

Cara MEMPERLEMAH Klaim "X menyebabkan Y":
- Tunjukkan variabel ketiga Z-lah yang sebenarnya menyebabkan Y (bukan X).
- Tunjukkan hubungan terbalik (Y yang menyebabkan X), atau X ada tetapi Y tidak terjadi.$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 3, $q$2026-12-08 23:34:04.146$q$, $q$2026-12-08 23:34:04.146$q$),
(75, $q$baadc686-72e2-4999-8320-5706eef5cf8e$q$, 18, $q$CALLOUT$q$, $q$Waspadai jebakan korelasi semu! Jika teks menyatakan "Kota dengan banyak jalur sepeda memiliki angka obesitas rendah, maka pembangunan jalur sepeda menurunkan obesitas", pelemah terkuatnya adalah bukti bahwa warga yang sudah gemar berolahraga memang memilih pindah ke kota berjalur sepeda.$q$, NULL, $q$PERINGATAN$q$, 4, $q$2026-12-08 23:34:04.146$q$, $q$2026-12-08 23:34:04.146$q$),
(76, $q$0f86e1ff-c607-44cd-b8b2-319f0436cfdf$q$, 18, $q$TEXT$q$, $q$Soal:
Seorang peneliti pendidikan menyatakan: "Sekolah menengah yang menerapkan kebijakan larangan ponsel di ruang kelas sejak awal semester mencatat kenaikan rata-rata nilai ujian matematika sebesar 12 persen. Hal ini membuktikan bahwa pembatasan akses ponsel di kelas secara langsung meningkatkan kemampuan numerasi siswa."
Manakah temuan berikut yang, jika benar, PALING MEMPERLEMAH simpulan peneliti tersebut?
A. Sebagian siswa merasa keberatan dengan kebijakan penitipan ponsel di loker pagi hari.
B. Sekolah yang menerapkan larangan ponsel tersebut pada semester yang sama juga menambah dua jam klinik pendalaman matematika setiap pekan.
C. Kebijakan larangan ponsel tidak memerlukan anggaran infrastruktur besar dari pihak sekolah.
D. Guru mata pelajaran bahasa juga melaporkan siswa lebih jarang mengantuk saat jam pelajaran berlangsung.
E. Di beberapa sekolah lain, ponsel sesekali digunakan untuk mengakses aplikasi kalkulator grafik.

Pembahasan:
1. Identifikasi Bukti & Klaim: Bukti = sekolah pelarang ponsel mengalami kenaikan nilai matematika 12%. Klaim = larangan ponsel secara langsung menjadi penyebab kenaikan nilai matematika.
2. Cari celah Asumsi Penghubung: peneliti berasumsi tidak ada intervensi akademik lain di semester yang sama yang ikut mendongkrak nilai matematika.
3. Opsi B menghadirkan variabel pengganggu langsung (penambahan 2 jam klinik pendalaman matematika per pekan pada semester yang sama), sehingga meruntuhkan kepastian bahwa kenaikan 12% murni disebabkan oleh larangan ponsel.
Jawaban: B$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 5, $q$2026-12-08 23:34:04.146$q$, $q$2026-12-08 23:34:04.146$q$),
(77, $q$359d83f0-3ad5-43e1-bcd4-aa804441abb6$q$, 19, $q$TEXT$q$, $q$Dalam paket Literasi Bahasa Indonesia, sering disajikan Teks 1 dan Teks 2 yang membahas fenomena induk yang sama (misalnya transisi kendaraan listrik, kecerdasan buatan di dunia medis, atau ketahanan pangan lokal) tetapi dari kacamata berbeda. Soal biasanya menanyakan hubungan kedua teks, persamaan sikap penulis, atau perbedaan fokus pembahasan.

Terdapat empat pola relasi antarteks yang paling umum muncul. Pertama, pola saling melengkapi aspek: Teks 1 membahas manfaat teknis suatu inovasi, sedangkan Teks 2 membahas tantangan regulasi atau dampak lingkungannya. Kedua, pola umum-khusus: Teks 1 memaparkan fenomena global secara makro, sedangkan Teks 2 menyajikan studi kasus spesifik di satu daerah Indonesia. Ketiga, pola sebab-solusi: Teks 1 membedah akar krisis, sedangkan Teks 2 menawarkan alternatif kebijakan penyelesaiannya. Keempat, pola kontradiksi/perdebatan: kedua penulis mengambil simpulan yang berseberangan terhadap isu yang sama.

Saat merumuskan perbedaan kedua teks, gunakan teknik matriks dua kolom di kertas coretan: tulis 3 kata kunci fokus Teks 1 di kiri dan 3 kata kunci fokus Teks 2 di kanan. Pastikan opsi jawaban yang Anda pilih mewakili Teks 1 dan Teks 2 secara berurutan tanpa terbalik posisinya!$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.196$q$, $q$2026-12-08 23:34:04.196$q$),
(78, $q$75378c1c-dcd8-40ca-a74d-f55b32d113ff$q$, 19, $q$CODE$q$, $q$4 Pola Hubungan Teks 1 & Teks 2 di SNBT:
1. Komplementer Aspek : Teks 1 fokus peluang ekonomi  | Teks 2 fokus dampak ekologis
2. Deduktif - Studi Kasus: Teks 1 tren umum nasional   | Teks 2 contoh nyata di satu wilayah
3. Masalah - Mitigasi : Teks 1 memetakan risiko bahaya | Teks 2 menjelaskan solusi pencegahan
4. Kontra - Perspektif: Teks 1 mendukung kebijakan X   | Teks 2 mengkritisi kelemahan X

Cek Keberpihakan Penulis:
- Objektif/Netral : Menyajikan data dua sisi tanpa ajakan memihak.
- Kritis/Waspada  : Mengakui manfaat awal, namun menekankan risiko yang belum tertangani.
- Optimistis/Mendukung: Menunjukkan bukti keberhasilan dan mendorong perluasan penerapan.$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:04.196$q$, $q$2026-12-08 23:34:04.196$q$),
(79, $q$f411ee81-5ae6-4ff9-a000-c73dbcd46085$q$, 19, $q$CALLOUT$q$, $q$Periksa urutan penyebutan di opsi jawaban dengan ekstra teliti! Pembuat soal sering menaruh opsi pengecoh yang isinya 100% akurat, tetapi menukar label "Teks 1 menguraikan B, sedangkan Teks 2 menguraikan A" padahal di soal B ada di Teks 2.$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:04.196$q$, $q$2026-12-08 23:34:04.196$q$),
(80, $q$0fbdb13b-197d-444d-a39e-94738bc86874$q$, 19, $q$TEXT$q$, $q$Soal:
Teks 1:
Desalinasi air laut berbasis membran osmosis balik kini mampu menyuplai hingga 40 persen kebutuhan air bersih di wilayah kepulauan gersang. Efisiensi pompa pemulihan tekanan generasi terbaru berhasil memangkas konsumsi listrik proses penyaringan hingga sepertiga dibandingkan satu dekade silam.

Teks 2:
Pembuangan limbah air garam pekat (brine) sisa instalasi desalinasi kembali ke perairan dangkal berisiko meningkatkan salinitas lokal dan menurunkan kadar oksigen terlarut. Tanpa pipa difusi laut dalam, organisme bentik seperti lamun dan karang di sekitar titik pembuangan dapat mengalami stres osmotik berat.

Perbedaan fokus penyajian antara Teks 1 dan Teks 2 yang paling tepat adalah...
A. Teks 1 membahas sejarah kegagalan desalinasi, sedangkan Teks 2 membahas penghematan energi pompa.
B. Teks 1 menguraikan kemajuan efisiensi teknologi desalinasi, sedangkan Teks 2 menyoroti risiko ekologis limbahnya.
C. Teks 1 menolak pembangunan instalasi desalinasi, sedangkan Teks 2 mendukung perluasan desalinasi pesisir.
D. Teks 1 menyoroti kerusakan padang lamun, sedangkan Teks 2 menjelaskan suplai air bersih kepulauan.
E. Kedua teks sama-sama membuktikan bahwa desalinasi tidak layak diterapkan di wilayah kepulauan.

Pembahasan:
1. Kata kunci Teks 1: suplai air bersih 40%, efisiensi pompa memangkas konsumsi listrik -> fokus pada manfaat dan kemajuan efisiensi teknologi.
2. Kata kunci Teks 2: limbah brine pekat, kenaikan salinitas, risiko stres osmotik organisme bentik -> fokus pada dampak/risiko ekologis apabila tidak dimitigasi.
3. Cek urutan Teks 1 lalu Teks 2: Opsi B cocok secara isi maupun urutan (sedangkan Opsi D sengaja dibalik untuk menjebak pembaca terburu-buru).
Jawaban: B$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:04.196$q$, $q$2026-12-08 23:34:04.196$q$),
(81, $q$3044dec0-feae-4195-9b8d-d1374b5ec8ba$q$, 20, $q$TEXT$q$, $q$Format soal tabel verifikasi pernyataan (menentukan Benar/Salah atau Sesuai/Tidak Sesuai untuk 4 sampai 5 butir klaim sekaligus) menguji ketelitian silang antara narasi teks dan data numerik pelengkap. Tantangan terbesarnya bukan pada kerumitan bahasa, melainkan pada jebakan perubahan satuan, pergeseran rentang waktu, dan pencampuradukan antara jumlah absolut dengan persentase.

Sebagai contoh, apabila sebuah tabel melaporkan bahwa pangsa energi surya meningkat dari 8 persen (tahun 2020) menjadi 12 persen (tahun 2025), ada dua cara berbeda menyatakan kenaikan tersebut: terjadi kenaikan sebesar 4 poin persentase (12 - 8 = 4), ATAU terjadi peningkatan relatif sebesar 50 persen terhadap porsi awal ((12 - 8)/8 * 100% = 50%). Pembuat soal kerap memancing kesalahan siswa dengan menulis "pangsa meningkat 4 persen dari kapasitas awal" atau mengklaim "jumlah produksi turun" padahal hanya persentase porsinya yang turun di tengah kue total produksi yang membesar.

Saat memverifikasi kalimat fakta vs opini di dalam wacana jurnalistik-ilmiah, ingat patokan objektifnya: fakta adalah peristiwa yang telah terjadi dan memiliki parameter terverifikasi (angka pengukuran, tanggal kejadian, lokasi, hasil observasi tercatat), sedangkan opini/prediksi ditandai oleh kata penilaian subjektif ("cukup memuaskan", "sangat mengkhawatirkan") atau proyeksi masa depan yang belum terjadi ("diperkirakan akan", "sebaiknya pemerintah").$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.227$q$, $q$2026-12-08 23:34:04.227$q$),
(82, $q$8029bb69-6f79-4f49-ae15-1d9964528a96$q$, 20, $q$CODE$q$, $q$4 Jebakan Klasik Verifikasi Data Wacana:
1. Porsi (%) vs Nilai Absolut : Persentase turun BELUM TENTU jumlah aslinya turun jika totalnya naik besar!
2. Poin Persentase vs % Relatif: Naik dari 10% ke 15% = naik 5 poin persentase = naik 50% secara relatif.
3. Kata Kualifikasi Kuantitas :
   - "Mayoritas / Sebagian besar" === wajib > 50% dari total
   - "Hampir separuh"             === sekitar 45% - 49% (kurang dari 50%)
   - "Seluruh / Tanpa terkecuali" === wajib 100%
4. Batas Waktu & Wilayah      : Cek apakah klaim menyebut "setiap tahun" padahal ada 1 tahun yang stagnan!$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:04.227$q$, $q$2026-12-08 23:34:04.227$q$),
(83, $q$62f0d4b0-cc08-4c97-b36f-1e01588aa664$q$, 20, $q$CALLOUT$q$, $q$Jika data grafik tahun 2021-2025 berturut-turut adalah 120, 135, 135, 150, dan 170 ton, pernyataan "Volume panen selalu meningkat setiap tahun selama periode 2021-2025" bernilai SALAH karena pada 2022 ke 2023 nilainya stagnan (tetap 135 ton)!$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:04.227$q$, $q$2026-12-08 23:34:04.227$q$),
(84, $q$6805efb6-e40a-44ff-9506-2eaf0af17e2e$q$, 20, $q$TEXT$q$, $q$Soal:
Berdasarkan laporan Dinas Perpustakaan Kota X, total kunjungan pembaca pada tahun 2024 tercatat sebanyak 100.000 kunjungan (60% pelajar SMA, 25% mahasiswa, 15% umum). Pada tahun 2025, total kunjungan melonjak menjadi 150.000 kunjungan dengan komposisi 50% pelajar SMA, 30% mahasiswa, dan 20% umum.
Manakah pernyataan berikut yang SESUAI dengan data laporan tersebut?
A. Jumlah kunjungan pelajar SMA pada tahun 2025 mengalami penurunan dibandingkan tahun 2024.
B. Lebih dari separuh pengunjung perpustakaan pada tahun 2025 berasal dari kalangan non-pelajar SMA.
C. Jumlah kunjungan pelajar SMA bertambah sebanyak 15.000 kunjungan meskipun persentase porsinya turun.
D. Kunjungan kelompok umum pada tahun 2024 lebih banyak daripada kunjungan mahasiswa tahun 2024.
E. Kenaikan jumlah kunjungan mahasiswa dari tahun 2024 ke 2025 kurang dari 10.000 kunjungan.

Pembahasan:
1. Hitung nilai absolut pelajar SMA: tahun 2024 = 60% * 100.000 = 60.000 kunjungan. Tahun 2025 = 50% * 150.000 = 75.000 kunjungan.
2. Terlihat jelas bahwa meskipun porsi persentasenya turun dari 60% ke 50%, jumlah kunjungan absolut pelajar SMA justru NAIK dari 60.000 menjadi 75.000 (bertambah 15.000 kunjungan). Ini menggugurkan A dan membuktikan C benar!
3. Verifikasi cepat opsi lain: B salah (non-SMA 2025 tepat 50%, bukan "lebih dari separuh"); D salah (15% < 25%); E salah (mahasiswa naik dari 25.000 ke 45.000 = naik 20.000).
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:04.227$q$, $q$2026-12-08 23:34:04.227$q$),
(85, $q$99054c8b-7ea4-4f00-81b7-8e3e2c4de650$q$, 21, $q$TEXT$q$, $q$Penalaran Matematika (PM) menguji kemampuan menerjemahkan wacana dunia nyata seperti skema diskon ritel, pajak progresif, cicilan koperasi, atau pembagian keuntungan usaha menjadi persamaan aljabar yang presisi. Kesalahan paling umum pada diskon bertingkat (misalnya tertulis "Diskon 30% + 20%") adalah menjumlahkan persentase secara langsung menjadi 50%. Secara matematis, diskon kedua dihitung dari harga yang SUDAH dipotong diskon pertama, sehingga faktor pengali harganya adalah (1 - 0,30) * (1 - 0,20) = 0,70 * 0,80 = 0,56, artinya total diskon efektifnya 44%.

Prinsip serupa membedakan bunga tunggal dan bunga majemuk. Bunga tunggal dihitung tetap dari modal awal M0 pada setiap periode: Mn = M0 * (1 + n * i). Sebaliknya, bunga majemuk menghitung bunga di atas akumulasi modal plus bunga periode sebelumnya: Mn = M0 * (1 + i)^n.

Pada soal tarif progresif (seperti tagihan air PDAM, tarif parkir per jam, atau pajak penghasilan berlapis), pecahlah konsumsi total ke dalam blok-blok kuota sesuai tabel aturan. Misalnya 10 m^3 pertama dikenai tarif blok I, 10 m^3 berikutnya dikenai tarif blok II, dan hanya kelebihan sisanya yang dikenai tarif blok III.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.306$q$, $q$2026-12-08 23:34:04.306$q$),
(86, $q$704ce235-4a79-4282-9d1b-e9b8d848415d$q$, 21, $q$CODE$q$, $q$1. Diskon Bertingkat d1% lalu d2%:
   - Harga Akhir    = Harga_Awal * (1 - d1/100) * (1 - d2/100)
   - Diskon Efektif = d1 + d2 - (d1 * d2)/100  (dalam %)

2. Untung/Rugi terhadap Harga Beli (Modal M):
   - Harga Jual     = M * (1 + p/100)  untuk untung p%
   - Modal Awal M   = Harga_Jual / (1 + p/100)  [JANGAN kurangi p% dari Harga Jual!]

3. Bunga Tunggal vs Bunga Majemuk (Modal M0, suku bunga i per periode, n periode):
   - Bunga Tunggal  : Mn = M0 * (1 + n * i)
   - Bunga Majemuk  : Mn = M0 * (1 + i)^n$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:04.306$q$, $q$2026-12-08 23:34:04.306$q$),
(87, $q$93337e5d-dad4-44a8-af42-caf04116de6f$q$, 21, $q$CALLOUT$q$, $q$Jika seorang pedagang menjual barang seharga Rp240.000 dan memperoleh untung 20%, modal belinya BUKAN Rp240.000 dikurangi 20% (Rp192.000)! Modal selalu 100%, sehingga Harga Jual = 120% * Modal -> Modal = 240.000 / 1,2 = Rp200.000.$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:04.306$q$, $q$2026-12-08 23:34:04.306$q$),
(88, $q$c6844ca6-e8a1-4f26-9c48-81b815ee3666$q$, 21, $q$TEXT$q$, $q$Soal:
Sebuah toko buku pendidikan menawarkan dua skema promosi untuk paket buku persiapan PTN berlabel harga Rp250.000. Toko A memberikan diskon bertingkat 20% + 10%, sedangkan Toko B memberikan potongan harga langsung Rp65.000 tanpa diskon tambahan. Pernyataan manakah yang benar?
A. Harga akhir di Toko A sama dengan harga akhir di Toko B, yaitu Rp175.000.
B. Harga akhir di Toko A lebih murah Rp5.000 dibandingkan Toko B.
C. Harga akhir di Toko B lebih murah Rp5.000 dibandingkan Toko A.
D. Harga akhir di Toko A adalah Rp175.000 sehingga lebih hemat Rp10.000.
E. Diskon efektif di Toko A setara dengan potongan 30% atau Rp75.000.

Pembahasan:
1. Hitung harga akhir di Toko A (diskon bertingkat 20% dilanjutkan 10%): Harga_A = 250.000 * (1 - 0,20) * (1 - 0,10) = 250.000 * 0,8 * 0,9 = 250.000 * 0,72 = Rp180.000.
2. Hitung harga akhir di Toko B (potongan tunai Rp65.000): Harga_B = 250.000 - 65.000 = Rp185.000.
3. Bandingkan keduanya: Rp180.000 lebih murah Rp5.000 dibandingkan Rp185.000.
Jawaban: B$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:04.306$q$, $q$2026-12-08 23:34:04.306$q$),
(89, $q$acb617ee-57e2-4fac-b166-5ba3780c9277$q$, 22, $q$TEXT$q$, $q$Wacana geometri kontekstual di Penalaran Matematika biasanya menggabungkan bangun ruang tiga dimensi (tabung, kerucut, prisma atap rumah, tandon air) dengan laju perubahan terhadap waktu seperti debit pengisian keran, kecepatan putaran roda gigi, atau jarak pandang menara pengawas. Langkah pertama yang wajib dilakukan sebelum menulis rumus volume adalah menyamakan seluruh satuan panjang! Ingat konversi vital: 1 liter setara tepat dengan 1 dm^3 atau 1.000 cm^3, sedangkan 1 m^3 setara dengan 1.000 liter.

Pada soal laju kerja bersama (dua pompa mengisi tandon sementara terdapat satu celah kebocoran, atau dua mesin mencetak dokumen bersama-sama), jumlahkan laju kerja per satuan waktunya, bukan waktunya! Jika Pompa A mengisi penuh dalam tA menit dan Pompa B mengisi penuh dalam tB menit, maka dalam 1 menit keduanya mengisi sebesar (1/tA + 1/tB) bagian tandon.

Untuk soal lintasan terpendek semut atau kabel yang merambat di permukaan luar kubus/tabung dari satu sudut ke sudut seberang, bukalah jaring-jaring bangun ruang tersebut menjadi bidang datar dua dimensi terlebih dahulu. Jarak terpendek di permukaan ruang adalah garis lurus hipotenusa Pythagoras pada bidang jaring-jaring yang telah direbahkan.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.343$q$, $q$2026-12-08 23:34:04.343$q$),
(90, $q$b8aafd94-2f41-407c-9eec-06e4bc4262c8$q$, 22, $q$CODE$q$, $q$Konversi Satuan Volume & Debit:
- 1 m^3 = 1.000 dm^3 = 1.000 liter
- 1 liter = 1 dm^3 = 1.000 cm^3 = 1.000 mL
- Waktu = Volume_Target / Debit_Bersih, dengan Debit_Bersih = Sum(Q_masuk) - Sum(Q_keluar)

Laju Kerja Bersama (Pekerja A butuh waktu tA, Pekerja B butuh waktu tB):
- 1 / t_gabungan = 1 / tA + 1 / tB   ===>   t_gabungan = (tA * tB) / (tA + tB)

Volume Bangun Ruang Sering Diujikan:
- Prisma / Tabung : V = Luas_Alas * Tinggi
- Limas / Kerucut : V = (1/3) * Luas_Alas * Tinggi
- Bola            : V = (4/3) * pi * r^3,  Luas Permukaan = 4 * pi * r^2$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:04.343$q$, $q$2026-12-08 23:34:04.343$q$),
(91, $q$b820cb9d-2f69-49e0-bab0-ee0defd38bcc$q$, 22, $q$CALLOUT$q$, $q$Ubah satuan sentimeter (cm) langsung menjadi desimeter (dm) SEBELUM dipangkatkan dalam rumus volume! Mengubah r = 70 cm menjadi 7 dm jauh lebih aman daripada menghitung 70^2 * 100 lalu lupa membagi 1.000 saat mengubah cm^3 ke liter.$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:04.343$q$, $q$2026-12-08 23:34:04.343$q$),
(92, $q$5ebb3cb7-34c9-48ba-ba6e-30ef437c4257$q$, 22, $q$TEXT$q$, $q$Soal:
Sebuah tandon air berbentuk tabung tegak memiliki jari-jari alas 70 cm dan mula-mula dalam keadaan kosong. Tandon tersebut diisi menggunakan dua pipa masuk dengan debit masing-masing 18 liter/menit dan 14 liter/menit. Akibat katup penguras bawah yang kurang rapat, air merembes keluar secara konstan dengan laju 4 liter/menit. Berapa menit waktu yang diperlukan hingga ketinggian air di dalam tandon mencapai 100 cm? (Gunakan pi = 22/7)
A. 45 menit
B. 50 menit
C. 55 menit
D. 60 menit
E. 65 menit

Pembahasan:
1. Konversi ukuran ke desimeter (dm) agar volume langsung dalam satuan liter (dm^3): r = 70 cm = 7 dm dan tinggi air target h = 100 cm = 10 dm.
2. Hitung volume target air: V = pi * r^2 * h = (22/7) * 7 * 7 * 10 = 22 * 7 * 10 = 1.540 dm^3 = 1.540 liter.
3. Hitung debit bersih pengisian: Q_bersih = 18 + 14 - 4 = 28 liter/menit.
4. Waktu yang dibutuhkan: t = V / Q_bersih = 1.540 / 28 = 55 menit.
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:04.343$q$, $q$2026-12-08 23:34:04.343$q$),
(93, $q$17daa630-72c6-4cf3-9583-e4cf1b450306$q$, 23, $q$TEXT$q$, $q$Soal peluang di Penalaran Matematika sering disajikan dalam bentuk tabel silang dua arah (tabel kontingensi hasil survei atau uji medis) maupun skenario pengambilan sampel tanpa pengembalian. Pada tabel silang dua arah, bacalah kalimat pertanyaan dengan cermat untuk menentukan siapa ruang sampel penyebutnya! Frasa "Jika dipilih satu siswa secara acak dari SELURUH responden, peluang terpilihnya siswa kelas 12 yang gemar fisika" memakai total seluruh responden sebagai penyebut. Namun, frasa "Jika dipilih satu siswa dari kelompok KELAS 12, peluang ia gemar fisika" adalah peluang bersyarat P(Fisika | Kelas 12) yang hanya memakai jumlah siswa kelas 12 sebagai penyebut.

Ketika soal memuat kata kunci "minimal satu", "paling sedikit satu", atau "tidak semuanya gagal", menghitung satu per satu seluruh kombinasi akan menguras waktu ujian. Gunakan prinsip peluang komplemen: P(minimal satu berhasil) = 1 - P(semuanya gagal). Dengan satu pengurangan sederhana, tiga atau empat kasus terpisah langsung terwakili.

Bedakan pula pengambilan sampel acak SEKALIGUS (atau berurutan tanpa pengembalian) dengan pengambilan DENGAN pengembalian. Pengambilan k objek sekaligus dari total N objek diselesaikan paling rapi menggunakan kombinasi C(N, k) karena urutan pengambilan tidak memengaruhi isi genggaman akhir.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.426$q$, $q$2026-12-08 23:34:04.426$q$),
(94, $q$8f8c1c93-3f34-4635-a0c1-a507232a2008$q$, 23, $q$CODE$q$, $q$Rumus Inti Peluang Kontekstual:
1. Peluang Komplemen ("Minimal 1 sukses") : P(A) = 1 - P(A^c) = 1 - P(0 sukses)
2. Gabungan Dua Kejadian ("A atau B")     : P(A u B) = P(A) + P(B) - P(A n B)
3. Kejadian Saling Bebas ("A dan B")      : P(A n B) = P(A) * P(B)
4. Peluang Bersyarat ("A jika diketahui B"): P(A | B) = P(A n B) / P(B) = n(A n B) / n(B)
5. Frekuensi Harapan dari N percobaan     : Fh(A) = N * P(A)$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:04.426$q$, $q$2026-12-08 23:34:04.426$q$),
(95, $q$830b722b-8481-4d4a-82e9-27341763ee9c$q$, 23, $q$CALLOUT$q$, $q$Pada soal tabel dua arah (misalnya Baris = Jenis Kelamin, Kolom = Pilihan Prodi), lingkari segera frasa setelah kata "dari" atau "di antara" pada kalimat pertanyaan. Angka total dari kelompok yang dilingkari itulah penyebut pecahan peluang Anda!$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:04.426$q$, $q$2026-12-08 23:34:04.426$q$),
(96, $q$8310f0bc-f1af-46b5-ae8e-4d7885ec5713$q$, 23, $q$TEXT$q$, $q$Soal:
Sebuah kotak komponen praktikum elektronika berisi 5 sensor ultrasonik berfungsi baik dan 3 sensor rusak yang kemasannya identik. Jika seorang asisten laboratorium mengambil 2 sensor sekaligus secara acak, berapakah peluang terpilihnya PALING SEDIKIT satu sensor yang berfungsi baik?
A. 15/28
B. 18/28
C. 21/28
D. 25/28
E. 27/28

Pembahasan:
1. Total sensor di kotak N = 5 + 3 = 8 sensor. Banyak cara memilih 2 sensor sekaligus dari 8 sensor adalah n(S) = C(8, 2) = (8 * 7) / 2 = 28 cara.
2. Gunakan komplemen dari "paling sedikit 1 baik", yaitu kejadian "kedua sensor yang terambil semuanya rusak".
3. Banyak cara terambil 2 sensor rusak dari 3 sensor rusak yang ada: n(2 rusak) = C(3, 2) = 3 cara.
4. Peluang komplemen P(2 rusak) = 3/28. Maka P(minimal 1 baik) = 1 - 3/28 = 25/28.
Jawaban: D$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:04.426$q$, $q$2026-12-08 23:34:04.426$q$),
(97, $q$916e97bc-d718-40b1-b536-e43bc234533a$q$, 24, $q$TEXT$q$, $q$Statistika di Penalaran Matematika menitikberatkan pemahaman konseptual atas rata-rata gabungan, median data berkelompok/diagram batang, serta perilaku ukuran sebaran (jangkauan, simpangan kuartil, simpangan baku) ketika seluruh data dimodifikasi. Aturan emas perubahan data yang wajib dikuasai di luar kepala: apabila setiap data dikali konstanta k lalu ditambah c, maka semua ukuran PEMUSATAN (rata-rata, median, modus, kuartil) ikut dikali |k| (atau k) dan ditambah c, sedangkan semua ukuran SEBARAN (jangkauan, jangkauan antarkuartil, simpangan rata-rata, simpangan baku) HANYA dikali |k| dan TIDAK berubah oleh penjumlahan c!

Untuk menghitung rata-rata gabungan dua kelompok tanpa perkalian angka ribuan, gunakan teknik simpangan (deviasi) terhadap nilai acuan atau perbandingan jarak bobot. Jika Kelompok 1 (n1 orang, rata-rata x1) digabung dengan Kelompok 2 (n2 orang, rata-rata x2), rata-rata gabungannya selalu membagi selisih jarak antara x1 dan x2 berbanding terbalik dengan rasio jumlah anggotanya (n2 : n1).

Ketika menganalisis grafik pertumbuhan tahunan, perhatikan perbedaan kemiringan segmen garis (kenaikan absolut terbesar: y2 - y1 tertinggi) dengan laju pertumbuhan persentase terbesar ((y2 - y1)/y1 * 100%). Kenaikan absolut yang sama besar akan menghasilkan persentase pertumbuhan yang lebih tinggi apabila terjadi dari titik awal y1 yang lebih kecil.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.479$q$, $q$2026-12-08 23:34:04.479$q$),
(98, $q$eb88606b-fd6e-4b85-8441-24a6da77f41d$q$, 24, $q$IMAGE$q$, NULL, $q$/diagrams/statistik-pertumbuhan.svg$q$, $q$Perbandingan kenaikan absolut dengan laju pertumbuhan relatif tahunan pada grafik data$q$, 2, $q$2026-12-08 23:34:04.479$q$, $q$2026-12-08 23:34:04.479$q$),
(99, $q$59d53290-d12c-48a9-b709-7982f86ad233$q$, 24, $q$CODE$q$, $q$1. Rata-Rata Gabungan:
   x_gab = (n1 * x1 + n2 * x2) / (n1 + n2)

2. Efek Transformasi Linear (Setiap data x_i diubah menjadi y_i = a * x_i + b):
   - Pemusatan (Mean, Median, Modus) : Ikut dikali DAN ditambah -> y_bar = a * x_bar + b
   - Sebaran (Jangkauan, Qd, s)      : HANYA dikali |a| (penjumlahan b diabaikan!) -> s_y = |a| * s_x

3. Laju Pertumbuhan Relatif Periode t-1 ke t:
   g (%) = ((Nilai_t - Nilai_{t-1}) / Nilai_{t-1}) * 100%$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 3, $q$2026-12-08 23:34:04.479$q$, $q$2026-12-08 23:34:04.479$q$),
(100, $q$4adff6c1-860e-4580-b6db-a30482762222$q$, 24, $q$CALLOUT$q$, $q$Saat mencari median dari diagram batang frekuensi dengan N data (pastikan data sudah terurut!), hitung dulu total frekuensi N. Jika N ganjil, median adalah data ke-(N+1)/2; jika N genap, median adalah rata-rata data ke-(N/2) dan data ke-(N/2 + 1).$q$, NULL, $q$TIP$q$, 4, $q$2026-12-08 23:34:04.479$q$, $q$2026-12-08 23:34:04.479$q$);
INSERT INTO "lesson_content_blocks" ("id", "uuid", "lesson_id", "block_type", "text_content", "media_url", "caption", "order_index", "created_at", "updated_at") VALUES
(101, $q$ede4cf53-a599-441f-98f2-2014cbb20504$q$, 24, $q$TEXT$q$, $q$Soal:
Rata-rata nilai ujian praktikum kimia dari 18 siswa kelas XII IPA-1 adalah 76. Setelah 2 siswa yang mengikuti ujian susulan ditambahkan, rata-rata nilai seluruh 20 siswa tersebut naik menjadi 77. Jika selisih nilai kedua siswa ujian susulan tersebut adalah 6 poin, maka nilai tertinggi di antara kedua siswa susulan itu adalah...
A. 83
B. 85
C. 87
D. 89
E. 92

Pembahasan:
1. Hitung total nilai awal 18 siswa: Jumlah_18 = 18 * 76 = 1.368.
2. Hitung total nilai keseluruhan 20 siswa: Jumlah_20 = 20 * 77 = 1.540.
3. Jumlah nilai kedua siswa susulan (misalkan a dan b dengan a > b): a + b = 1.540 - 1.368 = 172.
4. Diketahui selisih nilai keduanya a - b = 6. Jumlahkan kedua persamaan: (a + b) + (a - b) = 172 + 6 -> 2a = 178 -> a = 89 (dan b = 83).
Jawaban: D$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 5, $q$2026-12-08 23:34:04.479$q$, $q$2026-12-08 23:34:04.479$q$),
(102, $q$90621377-2996-4492-99fe-223ec5c13325$q$, 25, $q$TEXT$q$, $q$Teks Literasi Bahasa Inggris di UTBK-SNBT didominasi oleh artikel sains populer, kesehatan masyarakat, sosiologi, dan lingkungan sepanjang 200 hingga 350 kata. Pertanyaan seperti "What is the passage mainly about?", "What is the author's primary purpose?", atau "Which title best summarizes the text?" menguji kemampuan Anda memisahkan payung gagasan utama (main idea) dari rincian pendukung (supporting details).

Untuk memetakan struktur teks dalam 30 detik, bacalah kalimat pertama dan terakhir paragraf pembuka (tempat thesis statement biasanya diletakkan), lalu baca kalimat pertama (topic sentence) dari setiap paragraf berikutnya. Perhatikan kata transisi penanda arah pikiran penulis: kata seperti "However", "Yet", "Nevertheless", dan "Contrary to popular belief" menandai pergeseran dari pandangan lama menuju argumen inti penulis yang sesungguhnya.

Saat memilih jawaban Primary Purpose, perhatikan kata kerja pembuka pada opsi A sampai E! Kata kerja "To describe / To explain / To examine" cocok untuk teks eksposisi objektif; "To argue / To advocate / To challenge" cocok untuk teks beropini kuat yang menolak atau mengusulkan kebijakan; sedangkan "To compare / To contrast" menuntut teks benar-benar menimbang dua subjek secara seimbang, bukan sekadar menyebut satu contoh pembanding di satu kalimat kecil.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.571$q$, $q$2026-12-08 23:34:04.571$q$),
(103, $q$c1e0f22f-38a3-48c9-9a67-c650b9b71ad7$q$, 25, $q$CODE$q$, $q$Kamus Verba Tujuan Penulis (Author Purpose Verbs):
- Netral / Eksposisi : to explain, to illustrate, to examine, to outline, to trace
- Argumentatif       : to argue for/against, to advocate, to refute, to criticize, to urge
- Evaluatif          : to assess, to weigh the pros and cons, to highlight limitations

Uji Eliminasi Opsi Main Idea:
1. Too Narrow : Hanya menyalin fakta 1 paragraf / 1 contoh kasus spesifik.
2. Too Broad  : Topik terlalu umum (misal "Climate change in Asia" padahal teks khusus bahas gambut Kalimantan).
3. Distorted  : Memutarbalikkan sebab-akibat atau menyelipkan kata ekstrem (solely, completely, never).$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:04.571$q$, $q$2026-12-08 23:34:04.571$q$),
(104, $q$0f52db08-1fdc-4b32-97cd-931f83be4b74$q$, 25, $q$CALLOUT$q$, $q$Pada soal detail negatif ("All of the following are mentioned in the passage EXCEPT..." atau "Which statement is NOT true?"), jangan membaca ulang seluruh teks dari awal! Ambil kata benda unik/angka/tahun dari tiap opsi, lalu pindai (scan) lokasinya di paragraf.$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:04.571$q$, $q$2026-12-08 23:34:04.571$q$),
(105, $q$be14c799-cad6-49ea-9f34-0681d0d12ef5$q$, 25, $q$TEXT$q$, $q$Soal:
Read the following excerpt:
"For decades, forest ecologists viewed trees primarily as solitary competitors fighting for sunlight and soil minerals. Recent isotope-tracing experiments, however, reveal that underground mycorrhizal fungal networks link the root systems of neighboring trees across species boundaries. Through these microscopic filaments, mature canopy trees transfer surplus carbon and nitrogen to shaded seedlings, measurably increasing juvenile survival rates during seasonal droughts."

What is the primary purpose of the excerpt?
A. To urge forestry departments to ban commercial timber harvesting in temperate forests.
B. To explain how recent experimental findings revise an older view of resource interaction among forest trees.
C. To classify all known species of mycorrhizal fungi found in tropical soil ecosystems.
D. To prove that shaded seedlings no longer require sunlight to perform photosynthesis.
E. To compare the financial costs of isotope-tracing experiments with traditional soil sampling.

Pembahasan:
1. Kalimat pertama menyajikan pandangan lama ("For decades... solitary competitors"). Kalimat kedua memiliki penanda "however" yang memperkenalkan temuan eksperimen baru tentang jaringan jamur bawah tanah, dilanjutkan kalimat ketiga tentang dampaknya bagi bibit pohon.
2. Evaluasi verba dan isi opsi: A (to urge... ban harvesting = tidak dibahas), C (to classify all species = terlalu luas/tidak ada klasifikasi), D (no longer require sunlight = distorsi ekstrem), E (financial costs = tidak disebut).
3. Opsi B ("To explain how recent experimental findings revise an older view...") menangkap struktur kontras pandangan lama vs bukti eksperimen baru secara utuh.
Jawaban: B$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:04.571$q$, $q$2026-12-08 23:34:04.571$q$),
(106, $q$d3704331-a95f-4fae-8547-2e57ebf635e1$q$, 26, $q$TEXT$q$, $q$Soal kosakata dalam konteks ("The word X in paragraph 2 is closest in meaning to...") TIDAK menguji arti kamus paling populer, melainkan arti spesifik kata tersebut di dalam kalimat soal! Kata bahasa Inggris sehari-hari sering memiliki makna sekunder akademik: misalnya kata "address" dalam kalimat "to address the water shortage" bukan berarti alamat rumah, melainkan "menangani/mengatasi" (deal with / tackle); kata "novel" dalam "a novel battery architecture" bukan berarti buku cerita fiksi, melainkan "baru/inovatif" (new / innovative); dan kata "sound" dalam "a scientifically sound method" berarti "valid/kokoh".

Apabila Anda bertemu kosakata sulit yang belum pernah dilihat sebelumnya, gunakan empat petunjuk konteks (context clues) di kalimat sekitarnya: petunjuk sinonim/definisi (setelah koma, kata "or", atau "that is"), petunjuk antonim/kontras (setelah "unlike", "whereas", "although"), petunjuk contoh ("such as", "including"), serta petunjuk sebab-akibat ("because", "consequently").

Pada soal Restatement ("Which of the following best restates the underlined sentence?"), jangan terpikat oleh opsi yang mengulang banyak kosakata persis dari kalimat asli! Opsi pengecoh sering menyalin kata-kata aslinya tetapi menukar posisi subjek-objek atau mengubah hubungan sebab-akibat. Parafrasa yang benar mempertahankan struktur logika utama (misalnya klausa syarat atau pertentangan) menggunakan sinonim yang setara tanpa menambah maupun memotong inti informasi.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.615$q$, $q$2026-12-08 23:34:04.615$q$),
(107, $q$16df4117-2a77-498b-a749-7c3be1791c55$q$, 26, $q$CODE$q$, $q$Polisemi Akademik yang Sering Menjebak di SNBT:
- address (v)  = tackle / deal with (menangani)     | novel (adj)   = new / original (baru)
- sound (adj)  = valid / reliable (kuat/sahih)      | yield (v/n)   = produce / harvest (menghasilkan)
- harbor (v)   = contain / shelter (menyimpan)      | stem from (v) = originate from (berasal dari)
- offset (v)   = counterbalance (mengimbangi)       | ubiquitous    = widespread / everywhere
- mitigate (v) = alleviate / lessen (meredakan)     | ephemeral     = short-lived / temporary

Checklist Soal Restatement (Parafrasa):
1. Tandai konektor logika kalimat asli (Although / Because / Unless / Not only...).
2. Pastikan opsi pilihan menjaga hubungan logika yang SAMA menggunakan sinonim.
3. Eliminasi opsi yang mengubah derajat kepastian ("may reduce" diubah jadi "eliminates").$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:04.615$q$, $q$2026-12-08 23:34:04.615$q$),
(108, $q$bbf34327-564b-4bf8-ac6b-d74e0a0e1835$q$, 26, $q$CALLOUT$q$, $q$Saat mengerjakan soal rujukan kata ganti ("The word 'they' in line 6 refers to..."), jangan hanya memilih kata benda jamak terdekat di sebelah kirinya! Substitusikan kandidat kata benda tersebut menggantikan "they" lalu baca utuh kalimatnya untuk memastikan predikatnya masuk akal secara makna.$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:04.615$q$, $q$2026-12-08 23:34:04.615$q$),
(109, $q$fef53ce2-2041-4d1a-955e-d59717ce56a2$q$, 26, $q$TEXT$q$, $q$Soal:
Read the following sentence from an academic article:
"Unless municipal governments pair electric bus subsidies with dedicated transit lanes, commuter travel times will remain stagnant despite lower tailpipe emissions."

Which of the following best restates the idea of the sentence above?
A. Electric bus subsidies have failed to reduce tailpipe emissions in cities that lack dedicated transit lanes.
B. Commuter travel times will improve only if city authorities combine electric bus incentives with exclusive bus lanes, even though emissions already drop.
C. Dedicated transit lanes are more effective at cutting tailpipe emissions than providing financial subsidies for electric buses.
D. Municipal governments should cancel electric bus subsidies until commuter traffic congestion disappears completely.
E. Because electric buses move slower than diesel buses, cities must build wider highways for daily commuters.

Pembahasan:
1. Bedah logika kalimat asli: "Unless A (subsidies + dedicated lanes), B (travel times remain stagnant / do not improve), despite C (lower emissions)." Ingat bahwa "Unless P, ~Q" setara secara logis dengan "Q only if P"!
2. Terjemahkan: waktu tempuh komuter hanya akan membaik apabila pemerintah kota menggabungkan insentif/subsidi bus listrik dengan jalur khusus bus, meskipun emisi gas buang sudah turun.
3. Opsi B memparafrasakan syarat "only if" dan konsesi "even though" secara akurat menggunakan sinonim (municipal governments -> city authorities, subsidies -> incentives, dedicated -> exclusive).
Jawaban: B$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:04.615$q$, $q$2026-12-08 23:34:04.615$q$),
(110, $q$a19cb50b-9276-4e98-bf69-79ff67f7211d$q$, 27, $q$TEXT$q$, $q$Menentukan sikap atau nada penulis (Author's Tone / Attitude) di teks akademik UTBK jauh lebih mudah apabila Anda memahami satu konvensi penulisan ilmiah: penulis jurnal dan artikel sains hampir TIDAK PERNAH bersikap ekstrem emosional! Oleh sebab itu, kosakata nada ekstrem seperti "hostile" (bermusuhan), "indifferent / apathetic" (masa bodoh, padahal penulis bersusah payah menulis artikel panjang!), "cynical" (sinis), "outraged" (murka), atau "euphoric" hampir selalu merupakan opsi pengecoh.

Sebagian besar teks SNBT berada di spektrum tengah yang terukur. Apabila teks semata-mata menyajikan data hasil riset tanpa penilaian nilai baik-buruk, nadanya adalah "objective", "informative", "analytical", atau "neutral". Apabila penulis mendukung suatu inovasi tetapi tetap jujur mengakui kendala teknis yang harus dibenahi, nadanya adalah "cautiously optimistic" atau "balanced and supportive". Apabila penulis menyoroti risiko serius yang diabaikan banyak pihak, nadanya adalah "concerned" atau "critical" (kritis-analitis, bukan mencaci).

Untuk soal Logical Inference ("What can be reasonably inferred from paragraph 3?"), bedakan inferensi logis dari spekulasi liar! Inferensi di ujian bahasa Inggris standar adalah kesimpulan jarak dekat yang pasti benar berdasarkan penggabungan satu atau dua kalimat di teks, bukan ramalan jauh di luar data bacaan.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.672$q$, $q$2026-12-08 23:34:04.672$q$),
(111, $q$e28d3212-0477-4fdc-9611-be52715c704f$q$, 27, $q$CODE$q$, $q$Spektrum Kosakata Tone / Attitude SNBT:
[POSITIF TERUKUR]         [NETRAL / ILMIAH]          [KRITIS / WASPADA]
- cautiously optimistic   - objective / impartial    - concerned
- supportive / approving  - analytical / explanatory - skeptical (meragukan bukti)
- appreciative            - informative / factual    - critical / cautionary

Opsi Pengecoh Ekstrem (95% SALAH di Teks Akademik):
- indifferent / apathetic (acuh tak acuh)   - hostile / belligerent (bermusuhan)
- sarcastic / mocking (mengejek)            - pessimistic / hopeless (putus asa)$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:04.672$q$, $q$2026-12-08 23:34:04.672$q$),
(112, $q$17ea860b-12be-4ead-8935-9bda51672a9f$q$, 27, $q$CALLOUT$q$, $q$Saat kalimat penutup penulis berbunyi "While X offers promising gains, long-term clinical trials remain essential before widespread adoption", perhatikan kombinasi kata "promising" (+) dan "remain essential" (kehati-hatian): itulah definisi buku teks dari nada "cautiously optimistic"!$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:04.672$q$, $q$2026-12-08 23:34:04.672$q$),
(113, $q$6f0b009a-e505-49c5-babe-30c32aa1d0ce$q$, 27, $q$TEXT$q$, $q$Soal:
Read the passage below:
"Sodium-ion batteries have emerged as a compelling alternative for grid-scale energy storage because sodium is orders of magnitude more abundant and inexpensive than lithium. Admittedly, current sodium-ion cells store roughly 25 percent less energy per kilogram, making them unsuitable for long-range passenger aircraft. For stationary solar farms where weight is negligible, however, early commercial deployments demonstrate reliable cycle stability even in sub-zero temperatures."

The author's attitude toward sodium-ion battery technology for grid storage can best be described as...
A. Dismissive due to its low energy density.
B. Indifferent toward its commercial viability.
C. Cautiously supportive and analytical.
D. Uncritically enthusiastic about its use in aviation.
E. Hostile toward traditional lithium mining industries.

Pembahasan:
1. Amati pilihan diksi penulis: penulis menggunakan kata positif terukur ("compelling alternative", "inexpensive", "reliable cycle stability"), sambil secara jujur memetakan batasannya ("Admittedly... 25 percent less energy per kilogram, making them unsuitable for... aircraft").
2. Sikap yang mengakui keterbatasan aplikasi penerbangan namun mendukung penggunaannya untuk penyimpanan jaringan surya stasioner berbasis bukti adalah "cautiously supportive and analytical".
3. Eliminasi A (dismissive = meremehkan total, salah), B (indifferent = tak peduli, salah), D (aviation justru disebut unsuitable), dan E (hostile = ekstrem tak berdasar).
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:04.672$q$, $q$2026-12-08 23:34:04.672$q$),
(114, $q$dc69fe3b-0b93-478a-9e2a-84b91f152524$q$, 28, $q$TEXT$q$, $q$Sejak format SNBT diperbarui, salah satu tipe wacana paling khas di Literasi Bahasa Inggris adalah utas forum diskusi daring (online discussion thread) yang memuat 4 hingga 6 unggahan singkat dari pengguna bernama berbeda (misalnya Maya, Liam, Nadia, dan Chen) yang menanggapi satu pertanyaan pemantik, di samping format klasik Paired Passages (Passage A dan Passage B).

Kunci menaklukkan soal utas diskusi adalah memberi label sikap satu kata pada setiap nama pengunggah tepat saat membaca pertama kali: apakah ia Setuju penuh (+), Setuju dengan syarat (+/-), Menolak (-), atau Menggeser sudut pandang ke solusi alternatif (Alt)? Banyak pertanyaan menanyakan "Who among the following participants shares a similar concern with Maya?" atau "Which poster directly refutes Liam's assumption?". Dengan catatan 1 baris per nama di kertas buram, Anda tidak akan tertukar siapa berpendapat apa.

Pada soal Paired Passages akademik, pertanyaan sintesis sering meminta Anda memprediksi bagaimana Penulis Teks B akan menanggapi klaim spesifik di Teks A. Jangan mengarang argumen baru: carilah titik temu variabel yang dibahas kedua penulis, lalu gunakan alasan eksplisit di Teks B sebagai dasar tanggapannya.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.706$q$, $q$2026-12-08 23:34:04.706$q$),
(115, $q$fb5a2e57-b6d8-4914-a85d-706325485d0d$q$, 28, $q$CODE$q$, $q$Metode Pemetaan Cepat Utas Forum SNBT (4-5 Posters):
Poster 1 (Raka)  : [+] Pro jadwal masuk sekolah jam 08.30 (alasan: kualitas tidur remaja)
Poster 2 (Elena) : [-] Kontra (alasan: bentrok jam berangkat kerja orang tua)
Poster 3 (Tariq) : [+/-] Setuju manfaat tidur, TAPI usul bus sekolah gratis dulu (solusi syarat)
Poster 4 (Sora)  : [+] Dukung Raka + tambah bukti riset nilai ujian naik

Tipe Pertanyaan Khas Forum Thread:
- "Who provides empirical/personal evidence supporting X's claim?" -> Cari yang searah [+]
- "On which point do Elena and Tariq agree?" -> Keduanya mengakui kendala transportasi pagi!
- "What is the tone of the thread overall?"  -> Constructive / deliberative debate.$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:04.706$q$, $q$2026-12-08 23:34:04.706$q$),
(116, $q$b4312a4d-ccaa-4959-ad1b-6351921adc8f$q$, 28, $q$CALLOUT$q$, $q$Waspadai unggahan peserta forum yang dibuka dengan kalimat sopan seperti "I see Nadia's point, but..."! Kalimat tersebut BUKAN tanda persetujuan penuh, melainkan konsesi sopan sebelum menyampaikan ketidaksetujuan atau keberatan utama setelah kata "but".$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:04.706$q$, $q$2026-12-08 23:34:04.706$q$),
(117, $q$a0d5384b-7aa8-4de8-8451-5d74e2cc7b49$q$, 28, $q$TEXT$q$, $q$Soal:
Read the discussion thread below regarding mandatory community service for high school graduation:
- Aris: "Requiring 40 hours of volunteering helps students connect classroom civic theory with real neighborhood needs. My stint at a local river clean-up sparked my interest in environmental engineering."
- Bella: "Calling it 'volunteering' when graduation depends on it is contradictory. Many twelfth-graders already help run family small businesses after school and simply lack spare afternoon hours."
- Danu: "I share Bella's concern about time pressure on working families, yet scrapping the program altogether would be a mistake. Schools could instead count documented caregiving or neighborhood apprenticeships toward the requirement."

How does Danu's contribution relate to Aris's and Bella's posts?
A. He completely rejects Aris's belief in civic engagement while endorsing Bella's call to abolish graduation requirements.
B. He acknowledges the equity issue raised by Bella and proposes a flexible policy adjustment that preserves the program.
C. He argues that environmental engineering internships should be the only activity counted as community service.
D. He criticizes both Aris and Bella for ignoring the administrative workload placed on high school teachers.
E. He proves that forty hours of volunteering is insufficient to influence students' university major choices.

Pembahasan:
1. Petakan posisi ketiga penutur: Aris [+] mendukung penuh berdasarkan pengalaman positif; Bella [-] menolak karena beban waktu siswa yang membantu usaha keluarga; Danu [+/-] mengakui kekhawatiran Bella ("share Bella's concern..."), menolak penghapusan total ("scrapping... would be a mistake"), dan mengusulkan fleksibilitas pengakuan jam.
2. Evaluasi opsi: Opsi B merangkum secara presisi jembatan sintesis yang dibangun Danu di antara keberatan Bella dan keberlanjutan program.
Jawaban: B$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:04.706$q$, $q$2026-12-08 23:34:04.706$q$),
(118, $q$ecc7a456-a08e-4cf8-a257-085f32f3ffec$q$, 29, $q$TEXT$q$, $q$Langkah pertama dalam mengerjakan limit fungsi lim_{x->a} f(x)/g(x) adalah melakukan substitusi langsung x = a. Apabila hasilnya berupa bilangan terdefinisi (termasuk 0 dibagi bilangan bukan nol yang hasilnya 0), maka itulah jawabannya! Metode pemfaktoran, perkalian sekawan akar, maupun Aturan L'Hopital HANYA boleh dipakai apabila substitusi langsung menghasilkan bentuk tak tentu 0/0 atau inf/inf.

Pada limit trigonometri untuk x mendekati 0, fondasi utamanya adalah kesetaraan lim_{u->0} (sin u)/u = 1 dan lim_{u->0} (tan u)/u = 1. Musuh utama yang sering membuat bentuk 0/0 belum bisa dicoret adalah fungsi kosinus! Setiap kali Anda melihat bentuk (1 - cos(kx)), jangan pernah mencoret cos seperti sin, melainkan segera ubah menggunakan identitas sudut rangkap: 1 - cos(kx) = 2 * sin^2(kx/2), yang untuk u kecil berperilaku setara dengan (1/2) * (kx)^2.

Untuk limit menuju tak hingga berbentuk selisih akar kuadrat lim_{x->inf} (sqrt(ax^2 + bx + c) - sqrt(px^2 + qx + r)), periksa koefisien kuadratnya terlebih dahulu. Jika a > p hasilnya +inf; jika a < p hasilnya -inf; dan tepat ketika a = p, nilai limit hingganya dapat dihitung cepat menggunakan rumus (b - q) / (2 * sqrt(a)).$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.789$q$, $q$2026-12-08 23:34:04.789$q$),
(119, $q$5d81bff7-c8b2-4411-ad4f-e3725e76ff83$q$, 29, $q$VIDEO$q$, NULL, $q$https://www.youtube.com/embed/WUvTyaaNkzM$q$, $q$Visualisasi intuisi dasar kalkulus, perubahan sesaat, dan konsep limit menuju turunan$q$, 2, $q$2026-12-08 23:34:04.789$q$, $q$2026-12-08 23:34:04.789$q$),
(120, $q$86efb846-ab0b-450c-9181-e88fa66bb25c$q$, 29, $q$CODE$q$, $q$Aproksimasi Cepat Limit Trigonometri (Saat u -> 0):
- sin(au) ~ au             |  tan(au) ~ au
- 1 - cos(au) = 2*sin^2(au/2) ~ (1/2) * a^2 * u^2
- cos(au) - cos(bu) ~ (1/2) * (b^2 - a^2) * u^2

Aturan L'Hopital (KHUSUS Bentuk Tak Tentu 0/0 atau inf/inf):
- lim_{x->a} f(x)/g(x) = lim_{x->a} f'(x)/g'(x)   (asalkan limit ruas kanan ada)

Limit Tak Hingga Selisih Akar (Koefisien utama sama, a = p):
- lim_{x->inf} [sqrt(ax^2 + bx + c) - sqrt(ax^2 + qx + r)] = (b - q) / (2 * sqrt(a))$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 3, $q$2026-12-08 23:34:04.789$q$, $q$2026-12-08 23:34:04.789$q$),
(121, $q$d01381cc-74d6-4a08-b2bf-051093a4d7a2$q$, 29, $q$CALLOUT$q$, $q$Jangan terapkan Aturan L'Hopital secara membabi buta tanpa mengecek apakah substitusi awal benar-benar 0/0! Jika lim_{x->0} cos(2x)/(x + 1) diturunkan dengan L'Hopital menjadi -2*sin(2x)/1 = 0, jawaban Anda langsung salah karena substitusi awalnya 1/1 = 1 (bukan 0/0).$q$, NULL, $q$PERINGATAN$q$, 4, $q$2026-12-08 23:34:04.789$q$, $q$2026-12-08 23:34:04.789$q$),
(122, $q$c23d084f-6dab-41ac-b816-3f208bac48ae$q$, 29, $q$TEXT$q$, $q$Soal:
Nilai dari lim_{x->0} (1 - cos(4x)) / (x * tan(2x)) adalah...
A. 1
B. 2
C. 4
D. 8
E. 16

Pembahasan:
1. Substitusi x = 0 menghasilkan (1 - 1) / (0 * 0) = 0/0 (bentuk tak tentu).
2. Ubah pembilang menggunakan identitas trigonometri: 1 - cos(4x) = 2 * sin^2(2x).
3. Tulis ulang bentuk limitnya:
   lim_{x->0} [2 * sin(2x) * sin(2x)] / [x * tan(2x)]
   = 2 * lim_{x->0} (sin(2x) / x) * lim_{x->0} (sin(2x) / tan(2x)).
4. Karena lim_{x->0} (sin(2x)/x) = 2 dan lim_{x->0} (sin(2x)/tan(2x)) = 1, diperoleh hasil akhir 2 * 2 * 1 = 4.
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 5, $q$2026-12-08 23:34:04.789$q$, $q$2026-12-08 23:34:04.789$q$),
(123, $q$69d2684f-cbf4-428e-ad24-f13fb616a627$q$, 30, $q$TEXT$q$, $q$Secara geometris, turunan pertama f'(x0) menyatakan kemiringan (gradien m) garis singgung kurva y = f(x) tepat di titik singgung (x0, f(x0)). Dua kata kunci hubungan garis yang wajib dikuasai di ujian mandiri PTN adalah: dua garis SEJAJAR memiliki gradien sama (m1 = m2), sedangkan dua garis TEGAK LURUS (seperti garis singgung dan garis normal) memiliki hasil kali gradien sama dengan -1 (m1 * m2 = -1).

Ketika menurunkan fungsi komposisi berlapis y = [u(x)]^n atau y = sin(g(x)), terapkan Aturan Rantai (Chain Rule) dari lapisan terluar menuju lapisan terdalam tanpa terlewat: dy/dx = n * [u(x)]^(n-1) * u'(x). Pada soal laju yang berkaitan (related rates) maupun gerak lurus kinematika, posisi s(t) diturunkan menjadi kecepatan v(t) = s'(t) dan diturunkan sekali lagi menjadi percepatan a(t) = v'(t) = s''(t).

Untuk analisis kemonotonan dan optimasi nilai ekstrem fungsi terdiferensialkan pada interval tertutup [a, b], carilah seluruh titik stasioner pembuat f'(x) = 0 terlebih dahulu. Fungsi naik pada interval f'(x) > 0 dan turun pada f'(x) < 0. Jangan lupa membandingkan nilai fungsi di titik stasioner dengan nilai fungsi di kedua ujung batas interval f(a) dan f(b) untuk menentukan nilai maksimum/minimum mutlak!$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.828$q$, $q$2026-12-08 23:34:04.828$q$),
(124, $q$209242b6-2217-4b75-8561-9b061acff70b$q$, 30, $q$IMAGE$q$, NULL, $q$/diagrams/kalkulus-limit-garis-singgung.svg$q$, $q$Interpretasi geometris turunan pertama sebagai gradien garis singgung dan titik stasioner kurva$q$, 2, $q$2026-12-08 23:34:04.828$q$, $q$2026-12-08 23:34:04.828$q$),
(125, $q$d39f688b-00bc-41ce-ae23-643dfc5b86ce$q$, 30, $q$CODE$q$, $q$Aturan Dasar Turunan:
- (u * v)' = u'v + uv'               |  (u / v)' = (u'v - uv') / v^2
- d/dx [u(x)^n]   = n * u(x)^(n-1) * u'(x)
- d/dx [sin u(x)] =  cos(u(x)) * u'(x) |  d/dx [cos u(x)] = -sin(u(x)) * u'(x)

Persamaan Garis di Titik Singgung (x1, y1) dengan m = f'(x1):
- Garis Singgung : y - y1 = m * (x - x1)
- Garis Normal   : y - y1 = (-1 / m) * (x - x1)

Uji Turunan Pertama & Kedua di Titik Stasioner f'(c) = 0:
- f''(c) < 0  ==> Maksimum Lokal   |  f''(c) > 0  ==> Minimum Lokal
- f''(c) = 0 (dengan perubahan tanda f'') ==> Titik Belok$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 3, $q$2026-12-08 23:34:04.828$q$, $q$2026-12-08 23:34:04.828$q$),
(126, $q$6ff92fb7-b357-4d63-a159-030f9dc2a66a$q$, 30, $q$CALLOUT$q$, $q$Jika soal memberikan titik P(xp, yp) dan meminta garis singgung kurva y = f(x) yang melalui P, CEK DULU apakah yp == f(xp)! Banyak soal SIMAK UI menaruh titik P di LUAR kurva, sehingga Anda harus memisalkan titik singgung di kurva sebagai (a, f(a)) terlebih dahulu.$q$, NULL, $q$TIP$q$, 4, $q$2026-12-08 23:34:04.828$q$, $q$2026-12-08 23:34:04.828$q$),
(127, $q$2149cf10-6a03-41f2-90b6-c6be4d671499$q$, 30, $q$TEXT$q$, $q$Soal:
Persamaan garis singgung pada kurva f(x) = x^3 - 3x^2 + 5x - 1 yang sejajar dengan garis y = 2x + 7 adalah...
A. y = 2x - 3
B. y = 2x - 1
C. y = 2x
D. y = 2x + 1
E. y = 2x + 2

Pembahasan:
1. Garis acuan y = 2x + 7 memiliki gradien m = 2. Karena garis singgung sejajar dengannya, maka gradien garis singgung juga m_gs = 2.
2. Turunkan fungsi kurva: f'(x) = 3x^2 - 6x + 5. Samakan dengan gradien m_gs = 2:
   3x^2 - 6x + 5 = 2 -> 3x^2 - 6x + 3 = 0 -> 3(x - 1)^2 = 0 -> diperoleh absis titik singgung tunggal x1 = 1.
3. Cari ordinat titik singgung dengan mensubstitusi x1 = 1 ke fungsi ASLI f(x):
   y1 = f(1) = 1^3 - 3(1)^2 + 5(1) - 1 = 1 - 3 + 5 - 1 = 2. Titik singgungnya adalah (1, 2).
4. Susun persamaan garis singgung: y - 2 = 2(x - 1) -> y - 2 = 2x - 2 -> y = 2x.
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 5, $q$2026-12-08 23:34:04.828$q$, $q$2026-12-08 23:34:04.828$q$),
(128, $q$971cb41c-b5a6-4839-bfb4-9ab8f28bbccf$q$, 31, $q$TEXT$q$, $q$Memilih teknik pengintegralan yang tepat menghemat banyak baris aljabar di ujian mandiri PTN. Gunakan Integral Substitusi setiap kali salah satu bagian integran merupakan kelipatan dari turunan bagian yang berada di dalam pangkat/akar/trigonometri, misalnya bentuk int x * sqrt(x^2 + 4) dx (karena turunan x^2 + 4 adalah 2x yang sebanding dengan faktor x di luar akar). Pada integral tentu, biasakan langsung mengubah batas bawah dan batas atas x menjadi batas dalam variabel u agar tidak perlu mengembalikan variabel u ke x di akhir perhitungan!

Sebaliknya, gunakan Integral Parsial (int u dv = u*v - int v du, atau metode tabel Tanzalin untuk polinomial dikali sinus/kosinus/eksponen) ketika integran berupa perkalian dua jenis fungsi berbeda yang tidak memiliki hubungan turunan satu sama lain, contohnya int x * cos(2x) dx. Pilih polinomial x^n sebagai bagian yang terus diturunkan hingga mencapai nol, dan pilih fungsi trigonometri sebagai bagian yang diintegralkan berulang.

Jangan lewatkan senjata rahasia SIMAK UI dan UTUL UGM: sifat simetri integral tentu pada selang simetris [-a, a]! Apabila f(x) adalah fungsi GANJIL (memenuhi f(-x) = -f(x), seperti x^3, sin(x), atau x^5 * cos(x)), maka int_{-a}^{a} f(x) dx = 0 secara instan tanpa perlu mengintegralkan sebaris pun! Apabila f(x) fungsi GENAP (f(-x) = f(x)), nilainya menjadi 2 * int_{0}^{a} f(x) dx.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.885$q$, $q$2026-12-08 23:34:04.885$q$),
(129, $q$90a64667-5ab2-415b-9707-e0e7ca55cda7$q$, 31, $q$CODE$q$, $q$Sifat Penting Integral Tentu:
1. Teorema Dasar Kalkulus : int_{a}^{b} f(x) dx = F(b) - F(a), dengan F'(x) = f(x)
2. Fungsi Ganjil f(-x)=-f(x): int_{-a}^{a} f(x) dx = 0  (Cek pertama kali saat batas -a s.d. a!)
3. Fungsi Genap  f(-x)= f(x): int_{-a}^{a} f(x) dx = 2 * int_{0}^{a} f(x) dx
4. Sifat Refleksi Raja    : int_{a}^{b} f(x) dx = int_{a}^{b} f(a + b - x) dx

Skema Tabel Parsial Tanzalin (contoh: int x^2 * sin(x) dx):
Turunkan (u) | Integralkan (dv) | Tanda
   x^2       |     sin(x)       |
   2x        |    -cos(x)       |  (+) -> -x^2*cos(x)
   2         |    -sin(x)       |  (-) -> +2x*sin(x)
   0         |     cos(x)       |  (+) -> +2*cos(x) + C$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:04.885$q$, $q$2026-12-08 23:34:04.885$q$),
(130, $q$6c2524db-c0d8-490a-b580-f06989b4ee41$q$, 31, $q$CALLOUT$q$, $q$Saat memakai substitusi u = g(x) pada integral tentu int_{a}^{b}, langsung ganti batas integral menjadi u1 = g(a) dan u2 = g(b). Begitu antiturunan dalam u selesai dihitung, substitusikan u2 dan u1 secara langsung!$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:04.885$q$, $q$2026-12-08 23:34:04.885$q$),
(131, $q$068a32ba-0525-454c-9503-3916fdbb228f$q$, 31, $q$TEXT$q$, $q$Soal:
Nilai dari integral tentu int_{0}^{sqrt(5)} 3x * sqrt(x^2 + 4) dx adalah...
A. 14
B. 16
C. 19
D. 21
E. 27

Pembahasan:
1. Gunakan substitusi: misalkan u = x^2 + 4, maka du = 2x dx sehingga x dx = (1/2) du.
2. Ubah batas pengintegralan ke variabel u:
   - Batas bawah: saat x = 0 -> u = 0^2 + 4 = 4.
   - Batas atas : saat x = sqrt(5) -> u = (sqrt(5))^2 + 4 = 5 + 4 = 9.
3. Tulis ulang dan hitung integral tentu dalam u:
   int_{4}^{9} 3 * u^(1/2) * (1/2) du = (3/2) * [(2/3) * u^(3/2)]_{4}^{9} = [u^(3/2)]_{4}^{9}.
4. Evaluasi batasnya: 9^(3/2) - 4^(3/2) = (sqrt(9))^3 - (sqrt(4))^3 = 3^3 - 2^3 = 27 - 8 = 19.
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:04.885$q$, $q$2026-12-08 23:34:04.885$q$),
(132, $q$4c42cfb9-2600-45ea-b2fe-978d984a4266$q$, 32, $q$TEXT$q$, $q$Luas daerah datar yang dibatasi oleh kurva atas y = f(x) dan kurva bawah y = g(x) dari x = a hingga x = b dirumuskan sebagai L = int_{a}^{b} (y_atas - y_bawah) dx. Apabila kedua kurva berpotongan di tengah-tengah interval [a, b], Anda WAJIB memecah integral menjadi dua bagian pada titik potong tersebut agar bagian luas di bawah tidak saling meniadakan dengan bagian luas di atas.

Khusus untuk daerah tertutup murni yang dibatasi oleh parabola-garis atau parabola-parabola tanpa batas garis vertikal tambahan (artinya batas a dan b semata-mata berasal dari dua akar titik potong persamaan selisih ax^2 + bx + c = 0), Anda dapat menggunakan rumus pintas diskriminan: Luas = (D * sqrt(D)) / (6 * a^2), dengan D = b^2 - 4ac. Rumus ini sah secara analitik dari hasil pengintegralan polinomial kuadrat di antara kedua akarnya dan memangkas perhitungan pecahan pangkat tiga yang rawan salah tanda.

Untuk volume benda putar sejauh 360 derajat mengelilingi sumbu-X, metode cakram/cincin menggunakan irisan tegak lurus sumbu putar: V = pi * int_{a}^{b} ([R_luar(x)]^2 - [r_dalam(x)]^2) dx. Perhatikan letak kuadratnya: kuadratkan masing-masing fungsi terlebih dahulu baru dikurangkan (y1^2 - y2^2), BUKAN dikurangkan dulu baru dikuadratkan ((y1 - y2)^2)!$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.920$q$, $q$2026-12-08 23:34:04.920$q$),
(133, $q$c80b88f6-597f-4e5b-b05b-648214fc52a2$q$, 32, $q$CODE$q$, $q$1. Luas Daerah di Antara Dua Kurva (x dari a ke b, f(x) >= g(x)):
   L = int_{a}^{b} [f(x) - g(x)] dx

2. Rumus Pintas Luas Tertutup Parabola-Garis / Dua Parabola:
   Selisihkan y1 - y2 = ax^2 + bx + c = 0  (hitung D = b^2 - 4ac > 0)
   L = (D * sqrt(D)) / (6 * a^2)

3. Volume Benda Putar 360 Derajat:
   - Putar Sumbu-X (Metode Cincin): V = pi * int_{a}^{b} (y_luar^2 - y_dalam^2) dx
   - Putar Sumbu-Y (Metode Cincin): V = pi * int_{c}^{d} (x_luar^2 - x_dalam^2) dy
   - Metode Kulit Tabung (Putar Sumbu-Y): V = 2 * pi * int_{a}^{b} x * |y1(x) - y2(x)| dx$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:04.920$q$, $q$2026-12-08 23:34:04.920$q$),
(134, $q$5789ec77-7f33-4e44-ad4e-fa21a4702caf$q$, 32, $q$CALLOUT$q$, $q$Rumus pintas D*sqrt(D)/(6a^2) HANYA berlaku apabila daerah hanya dibatasi oleh kedua kurva dari titik potong kiri penuh sampai titik potong kanan! Jika soal menambahkan batas potong garis vertikal seperti "dibatasi pula oleh sumbu-Y (x = 0)", Anda wajib menghitung integral tentu dengan batas yang diminta.$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:04.920$q$, $q$2026-12-08 23:34:04.920$q$),
(135, $q$486c180f-a327-40d5-aa68-2a8185c85c74$q$, 32, $q$TEXT$q$, $q$Soal:
Luas daerah tertutup yang dibatasi oleh parabola y = x^2 - 2x dan garis lurus y = x + 4 adalah...
A. 64/6 satuan luas
B. 85/6 satuan luas
C. 108/6 satuan luas
D. 125/6 satuan luas
E. 144/6 satuan luas

Pembahasan:
1. Karena daerah tertutup murni hanya dibatasi oleh satu parabola dan satu garis lurus di antara kedua titik potongnya, bentuk persamaan selisih y1 - y2 = 0:
   (x^2 - 2x) - (x + 4) = 0 -> x^2 - 3x - 4 = 0.
2. Identifikasi koefisien persamaan kuadrat selisih: a = 1, b = -3, dan c = -4.
3. Hitung nilai diskriminan D = b^2 - 4ac = (-3)^2 - 4(1)(-4) = 9 + 16 = 25 (sehingga sqrt(D) = 5).
4. Substitusikan ke rumus luas tertutup: L = (D * sqrt(D)) / (6 * a^2) = (25 * 5) / (6 * 1^2) = 125/6 satuan luas.
Jawaban: D$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:04.920$q$, $q$2026-12-08 23:34:04.920$q$),
(136, $q$5329522a-fc89-47eb-abd0-62418b8ea362$q$, 33, $q$TEXT$q$, $q$Perkalian matriks A * B tidak bersifat komutatif! Secara umum A * B != B * A, sehingga urutan pengalian dari KIRI atau dari KANAN sangat menentukan kebenaran penyelesaian persamaan matriks. Dua matriks A_(m x n) dan B_(p x q) hanya dapat dikalikan apabila banyak kolom matriks kiri sama dengan banyak baris matriks kanan (n = p), menghasilkan matriks berukuran m x q.

Akibat sifat non-komutatif tersebut, penyelesaian persamaan matriks A * X = B berbeda dengan X * A = B. Untuk menyelesaikan A * X = B, kita mengalikan A^(-1) dari sebelah KIRI kedua ruas sehingga diperoleh X = A^(-1) * B. Sebaliknya, untuk menyelesaikan X * A = B, kita mengalikan A^(-1) dari sebelah KANAN sehingga diperoleh X = B * A^(-1). Matriks persegi A disebut matriks singular apabila tidak memiliki invers, yang terjadi tepat ketika det(A) = 0.

Trik terpenting di soal ujian PTN adalah sifat multiplikatif determinan: det(A * B) = det(A) * det(B) dan det(A^(-1)) = 1 / det(A). Jika soal memberikan persamaan matriks rumit seperti A^3 * X = B^2 lalu hanya menanyakan nilai determinan det(X), Anda DILARANG menghitung pangkat dan invers matriks satu per satu! Cukup ambil determinan kedua ruas menjadi [det(A)]^3 * det(X) = [det(B)]^2.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:04.998$q$, $q$2026-12-08 23:34:04.998$q$),
(137, $q$e53e8e82-3ee3-4c7e-8843-b1df3edb7048$q$, 33, $q$CODE$q$, $q$Matriks Persegi 2x2, A = [[a, b], [c, d]]:
- Determinan : det(A) = |A| = ad - bc
- Invers     : A^(-1) = (1 / (ad - bc)) * [[d, -b], [-c, a]]   (syarat ad - bc != 0)

Sifat Sakti Determinan (Ordo n x n, misalnya 2 x 2 maka n = 2):
- det(A * B)   = det(A) * det(B)
- det(A^T)     = det(A)
- det(A^(-1))  = 1 / det(A)
- det(k * A)   = k^n * det(A)    [HATI-HATI: untuk matriks 2x2, det(3A) = 3^2 * det(A) = 9*det(A)!]

Persamaan Matriks:
- A * X = B  ==>  X = A^(-1) * B
- X * A = B  ==>  X = B * A^(-1)$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:04.998$q$, $q$2026-12-08 23:34:04.998$q$),
(138, $q$6648bae2-f127-4a22-b80a-d3ad57f8c843$q$, 33, $q$CALLOUT$q$, $q$Jebakan klasik nomor satu di matriks 2x2 adalah sifat det(k * A)! Karena konstanta k mengalikan kedua baris matriks 2x2 sekaligus, maka det(2A) = 2^2 * det(A) = 4 * det(A), BUKAN 2 * det(A). Untuk matriks 3x3, det(2A) = 2^3 * det(A) = 8 * det(A).$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:04.998$q$, $q$2026-12-08 23:34:04.998$q$),
(139, $q$557049f9-316c-44b8-8d32-779fe50666ec$q$, 33, $q$TEXT$q$, $q$Soal:
Diketahui matriks A = [[3, 2], [2, 2]] dan matriks B = [[5, -1], [4, 6]]. Jika matriks X berukuran 2x2 memenuhi persamaan A * X = B, maka nilai determinan dari matriks 2X adalah...
A. 17
B. 34
C. 51
D. 68
E. 136

Pembahasan:
1. Gunakan sifat determinan perkalian matriks pada A * X = B tanpa perlu mencari elemen matriks X: det(A) * det(X) = det(B).
2. Hitung masing-masing determinan:
   - det(A) = (3)(2) - (2)(2) = 6 - 4 = 2.
   - det(B) = (5)(6) - (-1)(4) = 30 + 4 = 34.
3. Maka 2 * det(X) = 34 -> det(X) = 17.
4. Ingat sifat skalar pada matriks ordo 2x2 (n = 2): det(2X) = 2^2 * det(X) = 4 * 17 = 68.
Jawaban: D$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:04.998$q$, $q$2026-12-08 23:34:04.998$q$),
(140, $q$f9c1d3a4-5050-4ffa-822b-c019a0f946d6$q$, 34, $q$TEXT$q$, $q$Transformasi geometri pada bidang Kartesius memetakan setiap titik P(x, y) ke bayangan P'(x', y') melalui empat operasi dasar: translasi (pergeseran penjumlahan vektor), refleksi (pencerminan), rotasi (perputaran), dan dilatasi (perkalian skala). Seluruh transformasi linear yang berpusat di titik asal O(0, 0) dapat direpresentasikan secara ringkas sebagai perkalian matriks 2x2 terhadap vektor kolom titik [x; y].

Aturan urutan komposisi matriks transformasi WAJIB dibaca dari kanan ke kiri! Apabila suatu titik ditransformasikan oleh T1 (matriks M1) lalu DILANJUTKAN oleh T2 (matriks M2), maka bayangan akhirnya adalah P'' = M2 * (M1 * P) = (M2 * M1) * P. Artinya, matriks transformasi yang dikerjakan BELAKANGAN ditulis di sebelah KIRI.

Kaitan paling elegan antara matriks dan geometri terletak pada arti geometris nilai determinan: luas daerah bangun datar hasil transformasi oleh matriks M selalu sama dengan nilai mutlak determinan M dikalikan luas bangun semula, yakni Luas_Bayangan = |det(M)| * Luas_Awal. Jika det(M) bernilai negatif (seperti pada semua matriks pencerminan/refleksi yang determinannya -1), tanda negatif tersebut menandakan bahwa orientasi urutan titik sudut bangun terbalik (searah jarum jam menjadi berlawanan arah jarum jam).$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.034$q$, $q$2026-12-08 23:34:05.034$q$),
(141, $q$396ce5e5-dce6-47b6-9576-4290bd95d93e$q$, 34, $q$IMAGE$q$, NULL, $q$/diagrams/matriks-transformasi.svg$q$, $q$Pemetaan petak bidang oleh matriks transformasi linear dan makna luas determinan$q$, 2, $q$2026-12-08 23:34:05.034$q$, $q$2026-12-08 23:34:05.034$q$),
(142, $q$8ebccb09-5ba1-4732-b8f8-48aaaafb75ed$q$, 34, $q$VIDEO$q$, NULL, $q$https://www.youtube.com/embed/fNk_zzaMoSs$q$, $q$Visualisasi transformasi linear, vektor basis, dan determinan dalam aljabar linear$q$, 3, $q$2026-12-08 23:34:05.034$q$, $q$2026-12-08 23:34:05.034$q$),
(143, $q$c7b9c12d-d97a-4f9b-a5c1-275af5d1269c$q$, 34, $q$CODE$q$, $q$Matriks Transformasi Standar (Pusat O(0,0)):
- Refleksi Sumbu-X : [[1, 0], [0, -1]]     | Refleksi Sumbu-Y : [[-1, 0], [0, 1]]
- Refleksi y = x   : [[0, 1], [1, 0]]      | Refleksi y = -x  : [[0, -1], [-1, 0]]
- Rotasi +theta    : [[cos t, -sin t], [sin t, cos t]] (Rotasi +90 deg: [[0, -1], [1, 0]])
- Dilatasi [O, k]  : [[k, 0], [0, k]]

Komposisi & Luas Bayangan:
- T1 (matriks M1) dilanjutkan T2 (matriks M2)  ==>  Matriks Gabungan M = M2 * M1  [M2 di KIRI!]
- Luas Bayangan Bangun Datar                   ==>  L' = |det(M2) * det(M1)| * L_awal

Bayangan Kurva y = f(x):
1. Cari hubungan (x', y') = T(x, y).
2. Nyatakan x dan y lama dalam x' dan y', lalu substitusikan kembali ke persamaan kurva awal!$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 4, $q$2026-12-08 23:34:05.034$q$, $q$2026-12-08 23:34:05.034$q$),
(144, $q$f4d65fbc-326d-437f-9c97-a22e2b3acf69$q$, 34, $q$CALLOUT$q$, $q$Tidak perlu menghafal mati 8 matriks pencerminan dan rotasi! Cukup uji ke mana vektor basis kanan (1, 0) dan vektor basis atas (0, 1) berpindah secara visual: bayangan dari (1, 0) adalah kolom pertama matriks, dan bayangan dari (0, 1) adalah kolom kedua matriks.$q$, NULL, $q$TIP$q$, 5, $q$2026-12-08 23:34:05.034$q$, $q$2026-12-08 23:34:05.034$q$),
(145, $q$e420a021-43c3-4763-ba26-51b699118a8e$q$, 34, $q$TEXT$q$, $q$Soal:
Segitiga PQR memiliki titik-titik sudut P(1, 1), Q(5, 1), dan R(3, 7). Segitiga tersebut ditransformasikan oleh matriks M1 = [[2, 1], [1, 3]], kemudian dilanjutkan dengan pencerminan terhadap garis y = x. Luas bayangan akhir segitiga P''Q''R'' adalah...
A. 30 satuan luas
B. 48 satuan luas
C. 60 satuan luas
D. 72 satuan luas
E. 120 satuan luas

Pembahasan:
1. Hitung luas segitiga awal PQR: sisi PQ mendatar (sama-sama y = 1) dengan panjang alas = 5 - 1 = 4, dan tinggi dari puncak R(3, 7) ke garis y = 1 adalah 7 - 1 = 6. Maka L_awal = (1/2) * 4 * 6 = 12 satuan luas.
2. Hitung determinan matriks pertama M1: det(M1) = (2)(3) - (1)(1) = 6 - 1 = 5.
3. Pencerminan terhadap garis y = x memiliki matriks M2 = [[0, 1], [1, 0]] dengan det(M2) = -1 (pencerminan selalu mempertahankan ukuran luas karena |-1| = 1).
4. Gunakan rumus luas transformasi: L_akhir = |det(M2) * det(M1)| * L_awal = |(-1) * 5| * 12 = 5 * 12 = 60 satuan luas.
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 6, $q$2026-12-08 23:34:05.034$q$, $q$2026-12-08 23:34:05.034$q$),
(146, $q$9e693d9f-1043-46fd-b4b5-f72352505b7a$q$, 35, $q$TEXT$q$, $q$Pertanyaan pertama yang harus selalu Anda ajukan di setiap soal pencacahan adalah: "Apakah menukar urutan elemen menghasilkan kejadian yang BERBEDA?" Apabila jawabannya YA (seperti menyusun angka PIN 1-2-3 vs 3-2-1, memilih Ketua-Sekretaris-Bendahara, atau mengatur posisi duduk berjajar), gunakan Aturan Pengisian Tempat (Filling Slots) atau Permutasi P(n, r). Apabila jawabannya TIDAK (seperti memilih 3 anggota tim lomba cerdas cermat, berjabat tangan, atau mengambil 4 kelereng sekaligus), gunakan Kombinasi C(n, r).

Kapan kita memakai Aturan Penjumlahan dan kapan memakai Aturan Perkalian? Gunakan PERKALIAN apabila tahapan-tahapan pilihan terjadi secara berangkai dalam satu skenario utuh (kata kunci: "DAN", misalnya memilih baju DAN celana DAN sepatu). Gunakan PENJUMLAHAN apabila kita memecah persoalan menjadi beberapa kasus terpisah yang saling lepas/tidak mungkin terjadi bersamaan (kata kunci: "ATAU", misalnya Kasus 1 angka satuan 0 ATAU Kasus 2 angka satuan genap bukan 0).

Untuk susunan duduk melingkar di meja bundar berisi n orang, satu orang dijadikan patokan tetap sehingga banyak susunan berbeda adalah Permutasi Siklis (n - 1)!. Apabila ada k orang tertentu yang disyaratkan WAJIB duduk berdampingan, ikatlah k orang tersebut menjadi 1 blok kesatuan terlebih dahulu, susun objek besarnya, lalu kalikan dengan k! (permutasi internal di dalam ikatan tersebut).$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.082$q$, $q$2026-12-08 23:34:05.082$q$),
(147, $q$f972f2eb-c027-4200-ae5e-b486f2a4b103$q$, 35, $q$CODE$q$, $q$Peta Rumus Kombinatorika SMA:
1. Permutasi r dari n  (Urutan PENTING)     : P(n, r) = n! / (n - r)!
2. Kombinasi r dari n  (Urutan ABaikan)     : C(n, r) = n! / (r! * (n - r)!)
3. Permutasi Unsur Sama (k1, k2 unsur kembar): P = n! / (k1! * k2! * ...)
4. Permutasi Siklis Meja Bundar             : P_siklis = (n - 1)!

Teknik "Ikat Blok" & "Selipkan Celah":
- k orang WAJIB berdampingan       : Ikat k orang jadi 1 objek, lalu kalikan k! internal.
- 2 orang TIDAK BOLEH berdampingan : Hitung (Semua Susunan Bebas) - (Susunan Keduanya Diikat).$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:05.082$q$, $q$2026-12-08 23:34:05.082$q$),
(148, $q$740ca957-51f1-462b-9cc2-e90a6e26afd7$q$, 35, $q$CALLOUT$q$, $q$Saat menyusun bilangan ratusan/ribuan genap dari himpunan angka yang memuat angka 0 (misalnya {0, 1, 2, 3, 4, 5}), WAJIB pecah menjadi dua kasus terpisah: Kasus A (satuan = 0) dan Kasus B (satuan = 2 atau 4), karena syarat "angka ribuan tidak boleh 0" memengaruhi sisa pilihan!$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:05.082$q$, $q$2026-12-08 23:34:05.082$q$),
(149, $q$a87fc5a3-8236-47d1-8742-883b352cf344$q$, 35, $q$TEXT$q$, $q$Soal:
Sekolah akan mengirimkan 4 siswa sebagai tim debat tanpa pembedaan jabatan dari 6 kandidat kelas XI dan 4 kandidat kelas XII. Jika disyaratkan paling sedikit harus terdapat 2 siswa kelas XII di dalam tim tersebut, banyak susunan tim berbeda yang dapat dibentuk adalah...
A. 90
B. 105
C. 114
D. 115
E. 120

Pembahasan:
1. Karena memilih anggota tim tanpa jabatan (urutan tidak diperhatikan), gunakan Kombinasi.
2. Syarat "paling sedikit 2 siswa kelas XII" dalam tim 4 orang terbagi menjadi 3 kasus saling lepas:
   - Kasus 1 (2 kelas XII dan 2 kelas XI): C(4, 2) * C(6, 2) = 6 * 15 = 90 cara.
   - Kasus 2 (3 kelas XII dan 1 kelas XI): C(4, 3) * C(6, 1) = 4 * 6 = 24 cara.
   - Kasus 3 (4 kelas XII dan 0 kelas XI): C(4, 4) * C(6, 0) = 1 * 1 = 1 cara.
3. Jumlahkan seluruh kasus saling lepas: 90 + 24 + 1 = 115 susunan tim.
Jawaban: D$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:05.082$q$, $q$2026-12-08 23:34:05.082$q$),
(150, $q$4d7fef6b-bbe5-4f60-a3ee-5aee22a28a74$q$, 36, $q$TEXT$q$, $q$Tiga topik pengayaan kombinatorika yang sering menjadi pembeda skor di Ujian Mandiri PTN dan seleksi awal OSN adalah Prinsip Inklusi-Eksklusi, Metode Sekat-Bintang (Stars and Bars), serta Teorema Binomial Newton. Prinsip Inklusi-Eksklusi memperbaiki penghitungan ganda ketika dua atau tiga himpunan saling beririsan, misalnya menghitung banyaknya bilangan bulat dari 1 sampai 300 yang habis dibagi 3 atau 5: n(A u B) = n(A) + n(B) - n(A n B), di mana irisan A n B adalah bilangan yang habis dibagi KPK(3, 5) = 15.

Metode Stars and Bars menjawab persoalan pembagian n barang IDENTIK ke dalam k wadah BERBEDA (ekuivalen dengan banyaknya solusi bilangan bulat non-negatif x1 + x2 + ... + xk = n), yaitu sebesar C(n + k - 1, k - 1). Jika disyaratkan setiap wadah minimal mendapat 1 barang (solusi bilangan bulat positif xi >= 1), berikan 1 barang terlebih dahulu ke masing-masing wadah sehingga rumus ringkasnya menjadi C(n - 1, k - 1).

Pada Teorema Binomial Newton, penjabaran (A + B)^n merupakan jumlahan dari r = 0 hingga n atas suku C(n, r) * A^(n-r) * B^r. Ketika soal menanyakan koefisien x^k tertentu pada ekspansi seperti (2x^2 - 1/x)^6, tuliskan dulu bentuk umum pangkat x dalam variabel r, samakan eksponen x tersebut dengan k untuk mendapatkan nilai r, lalu hitung koefisien angkanya beserta tanda (-1)^r dengan cermat!$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.119$q$, $q$2026-12-08 23:34:05.119$q$);
INSERT INTO "lesson_content_blocks" ("id", "uuid", "lesson_id", "block_type", "text_content", "media_url", "caption", "order_index", "created_at", "updated_at") VALUES
(151, $q$7065b04a-1bbb-48c8-8f3e-97cecb6daed1$q$, 36, $q$CODE$q$, $q$1. Prinsip Inklusi-Eksklusi:
   - 2 Himpunan : |A u B| = |A| + |B| - |A n B|
   - 3 Himpunan : |A u B u C| = |A|+|B|+|C| - (|A n B|+|A n C|+|B n C|) + |A n B n C|

2. Distribusi Objek Identik (x1 + x2 + ... + xk = n):
   - Bilangan bulat non-negatif (xi >= 0) : C(n + k - 1, k - 1)
   - Bilangan bulat positif     (xi >= 1) : C(n - 1, k - 1)

3. Teorema Binomial Newton (A + B)^n:
   - Suku Umum T(r) = C(n, r) * A^(n - r) * B^r    (untuk r = 0, 1, ..., n)
   - Jumlah Seluruh Koefisien Polinomial P(x) : Substitusikan x = 1 -> P(1)$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:05.119$q$, $q$2026-12-08 23:34:05.119$q$),
(152, $q$a16485e5-246b-4c29-8994-e281d3826e72$q$, 36, $q$CALLOUT$q$, $q$Jika soal menanyakan "jumlah seluruh koefisien dari ekspansi (3x^2 - 2x + 1)^8", jangan pernah menjabarkannya! Substitusikan langsung x = 1 ke dalam kurung: (3(1) - 2(1) + 1)^8 = 2^8 = 256.$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:05.119$q$, $q$2026-12-08 23:34:05.119$q$),
(153, $q$bc11c9a0-c51c-44df-b541-a84c1b8aa6ee$q$, 36, $q$TEXT$q$, $q$Soal:
Nilai suku konstan (suku yang tidak memuat variabel x) pada penjabaran bentuk aljabar (2x^2 - 1/x)^6 adalah...
A. -120
B. -60
C. 15
D. 60
E. 120

Pembahasan:
1. Tulis suku umum ekspansi (2x^2 + (-x^(-1)))^6 untuk indeks r:
   T(r) = C(6, r) * (2x^2)^(6 - r) * (-x^(-1))^r
        = C(6, r) * 2^(6 - r) * (-1)^r * x^(12 - 2r - r)
        = C(6, r) * 2^(6 - r) * (-1)^r * x^(12 - 3r).
2. Suku konstan tidak memuat x, artinya pangkat variabel x bernilai 0:
   12 - 3r = 0 -> 3r = 12 -> r = 4.
3. Substitusikan r = 4 ke bagian koefisien (jangan lupakan tanda (-1)^4 = +1):
   Nilai = C(6, 4) * 2^(6 - 4) * (-1)^4 = 15 * 2^2 * 1 = 15 * 4 = 60.
Jawaban: D$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:05.119$q$, $q$2026-12-08 23:34:05.119$q$),
(154, $q$f62fab60-c027-4802-b001-56c3714240bf$q$, 37, $q$TEXT$q$, $q$Kunci utama menyelesaikan soal dinamika Hukum II Newton (Sigma F = m * a) tanpa pernah salah tanda adalah disiplin menggambar Diagram Benda Bebas (Free-Body Diagram). Isolasi satu per satu benda, lalu gambarkan hanya gaya-gaya yang BEKERJA PADA benda tersebut: gaya berat w = m*g selalu vertikal lurus menuju pusat bumi, gaya normal N selalu tegak lurus menjauhi bidang sentuh, gaya tegangan tali T selalu menarik searah tali, dan gaya gesek f selalu sejajar bidang sentuh melawan arah gerak (atau kecenderungan gerak).

Pada bidang miring bersudut kemiringan theta terhadap horizontal, putarlah sumbu koordinat sehingga sumbu-X sejajar bidang miring dan sumbu-Y tegak lurus bidang miring. Dengan orientasi ini, gaya berat w terurai menjadi komponen pendorong sejajar bidang w_x = m*g*sin(theta) dan komponen penekan tegak lurus bidang w_y = m*g*cos(theta). Perhatikan bahwa gaya normal N TIDAK selalu sama dengan m*g: pada bidang miring tanpa gaya luar vertikal lain berlaku N = m*g*cos(theta), sedangkan di dalam lift yang dipercepat ke atas berlaku N = m*(g + a).

Ketika bidang bersifat kasar (diketahui koefisien gesek statis mu_s dan kinetis mu_k), JANGAN langsung memakai f_k = mu_k * N! Uji dulu apakah gaya penggerak total mampu melampaui batas gesek statis maksimum f_s,maks = mu_s * N. Apabila gaya penggerak lebih kecil atau sama dengan f_s,maks, benda TETAP DIAM (a = 0) dan besar gaya gesek yang bekerja sama persis dengan besar gaya penggerak tersebut (bukan sebesar f_s,maks!).$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.185$q$, $q$2026-12-08 23:34:05.185$q$),
(155, $q$cfb91cf7-ccbb-4f13-8f24-49541f9ac558$q$, 37, $q$IMAGE$q$, NULL, $q$/diagrams/fisika-diagram-benda-bebas.svg$q$, $q$Penguraian vektor gaya berat, gaya normal, dan gaya gesek pada diagram benda bebas bidang miring$q$, 2, $q$2026-12-08 23:34:05.185$q$, $q$2026-12-08 23:34:05.185$q$),
(156, $q$607851da-03f4-4f56-b6ce-c70f7672f91b$q$, 37, $q$VIDEO$q$, NULL, $q$https://www.youtube.com/embed/kKKM8Y-u7ds$q$, $q$Penjelasan konsep Hukum I, II, dan III Newton beserta analisis gaya normal dan gesekan$q$, 3, $q$2026-12-08 23:34:05.185$q$, $q$2026-12-08 23:34:05.185$q$),
(157, $q$4a5e5549-1dfa-44a8-b2bf-e4df03cfec75$q$, 37, $q$CODE$q$, $q$Protokol Analisis Gaya Gesek (mu_s > mu_k):
1. Hitung Gaya Normal N dari Sigma F_tegak_lurus = 0.
2. Hitung Ambang Statis : f_s,maks = mu_s * N.
3. Bandingkan Gaya Penggerak F_dorong dengan f_s,maks:
   - Jika F_dorong <= f_s,maks ==> Benda DIAM (a = 0), gaya gesek aktual f = F_dorong!
   - Jika F_dorong >  f_s,maks ==> Benda BERGERAK, gunakan f_k = mu_k * N,
     sehingga a = (F_dorong - f_k) / m.

Sudut Istimewa Fisika Wajib Hafal:
- sin(37 deg) = 3/5 = 0,6   |   cos(37 deg) = 4/5 = 0,8   |   tan(37 deg) = 3/4
- sin(53 deg) = 4/5 = 0,8   |   cos(53 deg) = 3/5 = 0,6   |   tan(53 deg) = 4/3

Sistem Katrol Licin Tak Bermassa (Tali Tak Mulur):
- a_sistem = (Sigma F_penggerak_searah_gerak - Sigma F_penghambat) / (Sigma m_total)$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 4, $q$2026-12-08 23:34:05.185$q$, $q$2026-12-08 23:34:05.185$q$),
(158, $q$340cd555-48db-4da0-b0f9-9ae28ec03010$q$, 37, $q$CALLOUT$q$, $q$Jebakan favorit soal TKA Fisika: balok di lantai kasar memiliki f_s,maks = 25 N lalu ditarik gaya mendatar 18 N, dan soal menanyakan "Berapakah besar gaya gesek yang bekerja pada balok?". Jawabannya adalah 18 N (agar Sigma F = 0 saat diam), BUKAN 25 N!$q$, NULL, $q$PERINGATAN$q$, 5, $q$2026-12-08 23:34:05.185$q$, $q$2026-12-08 23:34:05.185$q$),
(159, $q$7d9066a8-4165-480e-a6db-9906a9e44409$q$, 37, $q$TEXT$q$, $q$Soal:
Sebuah balok bermassa 5 kg diletakkan tanpa kecepatan awal di atas bidang miring kasar yang membentuk sudut 37 derajat terhadap bidang mendatar (sin 37 derajat = 0,6; cos 37 derajat = 0,8; g = 10 m/s^2). Jika koefisien gesek statis antara balok dan bidang adalah 0,5 sedangkan koefisien gesek kinetisnya 0,25, berapakah besar percepatan yang dialami balok?
A. 0 m/s^2 (balok tetap diam)
B. 2 m/s^2
C. 3 m/s^2
D. 4 m/s^2
E. 6 m/s^2

Pembahasan:
1. Hitung komponen berat dan gaya normal pada balok (m = 5 kg, w = 50 N):
   - Gaya penggerak menuruni bidang: w_x = w * sin(37) = 50 * 0,6 = 30 N.
   - Gaya normal tegak lurus bidang: N = w * cos(37) = 50 * 0,8 = 40 N.
2. Uji syarat gerak dengan gaya gesek statis maksimum: f_s,maks = mu_s * N = 0,5 * 40 = 20 N.
3. Karena w_x (30 N) > f_s,maks (20 N), balok terbukti meluncur menuruni bidang miring!
4. Saat bergerak, gaya gesek yang bekerja adalah gesek kinetis: f_k = mu_k * N = 0,25 * 40 = 10 N.
5. Terapkan Hukum II Newton: a = (w_x - f_k) / m = (30 - 10) / 5 = 20 / 5 = 4 m/s^2.
Jawaban: D$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 6, $q$2026-12-08 23:34:05.185$q$, $q$2026-12-08 23:34:05.185$q$),
(160, $q$f8477a28-9a2e-481b-8ed9-c05cfd44f4f7$q$, 38, $q$TEXT$q$, $q$Banyak soal mekanika lintasan melengkung atau pegas yang mustahil diselesaikan dengan kinematika GLBB justru selesai dalam dua baris menggunakan Teorema Usaha-Energi. Teorema Usaha-Energi Kinetik menyatakan bahwa usaha total seluruh gaya (baik konservatif maupun non-konservatif) yang bekerja pada benda sama dengan perubahan energi kinetiknya: W_total = Delta EK = (1/2)m*v2^2 - (1/2)m*v1^2. Apabila tidak ada gaya non-konservatif seperti gesekan atau dorongan mesin (W_non-konservatif = 0), berlakulah Hukum Kekekalan Energi Mekanik: EP1 + EK1 = EP2 + EK2.

Namun, berhati-hatilah pada peristiwa TUMBUKAN atau ledakan! Ketika dua benda bertumbukan dan menempel (tumbukan tidak lenting sama sekali, seperti peluru bersarang di dalam ayunan balistik), sebagian besar energi kinetik berubah menjadi panas dan deformasi, sehingga Energi Mekanik TIDAK KEKAL selama proses tumbukan berlangsung! Besaran yang SELALU KEKAL pada setiap jenis tumbukan (selama resultan gaya luar impulsif nol) adalah Momentum Linear: m1*v1 + m2*v2 = m1*v1' + m2*v2'.

Oleh karena itu, pada soal gabungan seperti ayunan balistik atau bola meluncur lalu menumbuk balok di dasar lintasan, pisahkan prosesnya menjadi dua babak tegas: Babak 1 (meluncur licin sebelum/sesudah tumbukan) gunakan Kekekalan Energi Mekanik, sedangkan Babak 2 (detik terjadinya kontak tumbukan) gunakan Kekekalan Momentum Linear beserta persamaan koefisien restitusi e = -(v1' - v2') / (v1 - v2).$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.225$q$, $q$2026-12-08 23:34:05.225$q$),
(161, $q$b2709dc1-26b5-430d-8274-cb1fc2c652bf$q$, 38, $q$CODE$q$, $q$1. Usaha & Energi:
   - Usaha Gaya Konstan  : W = F * s * cos(alpha) = Luas di bawah grafik F terhadap x
   - Teorema Usaha-Energi: W_total = Delta EK   |   W_gesek + W_luar = EM_akhir - EM_awal
   - Energi Potensial    : EP_gravitasi = m * g * h   |   EP_pegas = (1/2) * k * (Delta x)^2

2. Impuls & Tumbukan 1 Dimensi (Ingat Momentum adalah VEKTOR, beri tanda + / - arah!):
   - Impuls : I = F_rata * Delta t = Luas grafik F-t = m * (v_akhir - v_awal)
   - Kekekalan Momentum : m1*v1 + m2*v2 = m1*v1' + m2*v2'  (BERLAKU di semua jenis tumbukan)
   - Koefisien Restitusi: e = -(v1' - v2') / (v1 - v2)
     * Lenting sempurna (e = 1) | Lenting sebagian (0 < e < 1) | Tidak lenting sama sekali (e = 0, v1'=v2'=v')$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:05.225$q$, $q$2026-12-08 23:34:05.225$q$),
(162, $q$da4afc78-e596-4a82-b309-f644c28b7b7e$q$, 38, $q$CALLOUT$q$, $q$Pada soal bola bergerak ke kanan (+10 m/s) dipukul raket hingga berbalik arah ke kiri (12 m/s), perubahan kecepatannya Delta v adalah (-12) - (+10) = -22 m/s (besarnya 22 m/s), BUKAN 12 - 10 = 2 m/s! Momentum dan kecepatan wajib menyertakan tanda arah.$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:05.225$q$, $q$2026-12-08 23:34:05.225$q$),
(163, $q$86b18931-1517-486e-aee2-60c835c32001$q$, 38, $q$TEXT$q$, $q$Soal:
Sebuah bola pejal kecil bermassa 0,5 kg dilepaskan tanpa kecepatan awal dari puncak talang melengkung licin pada ketinggian 3,2 m di atas lantai mendatar (g = 10 m/s^2). Tepat di dasar lintasan mendatar, bola menumbuk balok plastisin bermassa 1,5 kg yang sedang diam sehingga keduanya menyatu dan bergerak bersama. Kelajuan gabungan bola dan balok sesaat setelah tumbukan adalah...
A. 1,5 m/s
B. 2,0 m/s
C. 2,5 m/s
D. 3,2 m/s
E. 4,0 m/s

Pembahasan:
1. Babak 1 (Meluncur di lintasan licin sebelum tumbukan -> Kekekalan Energi Mekanik):
   m1 * g * h = (1/2) * m1 * v1^2 -> v1 = sqrt(2 * g * h) = sqrt(2 * 10 * 3,2) = sqrt(64) = 8 m/s.
2. Babak 2 (Tumbukan tidak lenting sama sekali karena keduanya menyatu -> Kekekalan Momentum Linear):
   m1 * v1 + m2 * v2 = (m1 + m2) * v'
   (0,5)(8) + (1,5)(0) = (0,5 + 1,5) * v' -> 4 = 2 * v' -> v' = 2,0 m/s.
Jawaban: B$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:05.225$q$, $q$2026-12-08 23:34:05.225$q$),
(164, $q$0bbc975d-adbb-4f52-87c0-49c5dae16c0d$q$, 39, $q$TEXT$q$, $q$Dalam rangkaian listrik arus searah (DC), hambatan kawat penghantar memenuhi R = rho * L / A: sebanding dengan panjang kawat L dan berbanding terbalik dengan luas penampang A (atau berbanding terbalik dengan kuadrat diameter kawat d^2). Ketika beberapa resistor dirangkai SERI, arus listrik I yang melaluinya sama besar sedangkan tegangan terbagi sebanding dengan besar hambatannya (pembagi tegangan). Sebaliknya, pada rangkaian PARALEL, beda potensial V di setiap cabang sama besar sedangkan arus terbagi berbanding terbalik dengan besar hambatan cabang (pembagi arus).

Apabila Anda menjumpai konfigurasi 5 resistor berbentuk belah ketupat atau huruf H dengan satu resistor melintang di jembatan tengah (R5) yang membuat rangkaian tidak bisa disederhanakan secara seri maupun paralel biasa, periksalah segera syarat kesetimbangan Jembatan Wheatstone! Kalikan silang pasangan hambatan yang berseberangan diagonal: R1 * R4 dibandingkan dengan R2 * R3.

Tepat ketika hasil kali silangnya sama (R1 * R4 = R2 * R3), potensial listrik di kedua ujung jembatan tengah bernilai sama persis (Delta V_tengah = 0), sehingga TIDAK ADA arus yang mengalir melewati resistor tengah R5 (I5 = 0)! Akibatnya, resistor tengah R5 dapat dihapus/dicabut dari gambar, dan empat resistor sisanya langsung berubah menjadi rangkaian seri-paralel sederhana.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.277$q$, $q$2026-12-08 23:34:05.277$q$),
(165, $q$ecbf0591-b4c4-438b-bc52-2d7d6bec16c3$q$, 39, $q$CODE$q$, $q$1. Hambatan Kawat & Hukum Ohm:
   - R = rho * L / A    (jika kawat ditarik hingga panjang jadi k*L dengan volume tetap, R' = k^2 * R!)
   - V = I * R

2. Pembagi Tegangan (Seri) & Pembagi Arus (2 Cabang Paralel R1 dan R2):
   - Seri    : V1 = [R1 / (R1 + R2)] * V_total
   - Paralel : R_p = (R1 * R2) / (R1 + R2)   |   I1 = [R2 / (R1 + R2)] * I_total  (pembilang pakai R lawan!)

3. Jembatan Wheatstone Setimbang (Cabang atas R1-R2, bawah R3-R4, jembatan tengah R5):
   - Syarat Setimbang : R1 * R4 == R2 * R3
   - Konsekuensi      : I_tengah = 0 A -> Cabut R5 -> R_total = [(R1+R2)*(R3+R4)] / [(R1+R2)+(R3+R4)]$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:05.277$q$, $q$2026-12-08 23:34:05.277$q$),
(166, $q$cd8d219c-3764-4898-b275-84c2dd606974$q$, 39, $q$CALLOUT$q$, $q$Perhatikan kata kunci "seutas kawat ditarik/diregangkan hingga panjangnya menjadi 3 kali semula"! Karena volume kawat V = A * L tetap konstan, saat panjang L naik 3 kali, luas penampang A menyusut jadi 1/3 kali, sehingga hambatannya melonjak menjadi 3 / (1/3) = 9 kali semula!$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:05.277$q$, $q$2026-12-08 23:34:05.277$q$),
(167, $q$4f6ed42c-29a7-4fa1-834d-4b176c4debc8$q$, 39, $q$TEXT$q$, $q$Soal:
Lima buah resistor dirangkai membentuk jembatan Wheatstone antara titik A dan B: jalur atas terdiri dari R1 = 3 ohm dan R2 = 6 ohm; jalur bawah terdiri dari R3 = 4 ohm dan R4 = 8 ohm; sedangkan di antara titik tengah jalur atas dan titik tengah jalur bawah terpasang resistor jembatan R5 = 10 ohm. Jika ujung A dan B dihubungkan ke sumber tegangan ideal 36 volt, kuat arus total yang keluar dari sumber tegangan adalah...
A. 3,6 A
B. 4,5 A
C. 6,0 A
D. 7,0 A
E. 9,0 A

Pembahasan:
1. Uji syarat kesetimbangan Jembatan Wheatstone (kali silang hambatan berseberangan):
   R1 * R4 = 3 * 8 = 24, dan R2 * R3 = 6 * 4 = 24.
2. Karena R1 * R4 = R2 * R3, jembatan dalam keadaan setimbang sehingga arus pada R5 = 0 A dan R5 dapat diabaikan.
3. Jalur atas menjadi seri: R_atas = 3 + 6 = 9 ohm. Jalur bawah menjadi seri: R_bawah = 4 + 8 = 12 ohm.
4. Hitung arus tiap cabang paralel langsung dari V = 36 V (lebih cepat daripada menyamakan pecahan Rp): I_atas = 36 / 9 = 4 A dan I_bawah = 36 / 12 = 3 A. Maka arus total I_total = 4 + 3 = 7,0 A.
Jawaban: D$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:05.277$q$, $q$2026-12-08 23:34:05.277$q$),
(168, $q$9d90aba8-da80-4887-95e6-1c648594f098$q$, 40, $q$TEXT$q$, $q$Ketika rangkaian memiliki lebih dari satu sumber GGL (baterai) pada cabang-cabang berbeda, Hukum I dan II Kirchhoff menjadi alat analisis universal. Hukum I Kirchhoff (kekekalan muatan pada titik cabang) menyatakan Sigma I_masuk = Sigma I_keluar. Hukum II Kirchhoff (kekekalan energi dalam satu lintasan tertutup/loop) menyatakan jumlah aljabar perubahan potensial mengelilingi satu loop penuh sama dengan nol: Sigma E + Sigma(I * R) = 0.

Agar tidak pernah bingung tanda positif-negatif saat berkeliling loop, tetapkan satu konvensi tunggal yang konsisten: pilih arah putaran loop bebas, lalu saat melintasi baterai, tulis (-E) apabila menabrak kutub pendek/negatif terlebih dahulu dan (+E) apabila menabrak kutub panjang/positif terlebih dahulu; saat melintasi resistor (termasuk hambatan dalam baterai r!), tulis (+I * R) jika arah jalan searah arus I dan (-I * R) jika berlawanan arah arus I. Apabila di akhir hitungan nilai I bernilai negatif, besar angkanya sudah 100% benar, tanda minus hanya berarti arah arus sebenarnya berlawanan dengan tebakan awal Anda.

Pada perhitungan daya dan energi lampu pijar bertuliskan spesifikasi pabrik (P_spek, V_spek), ingat bahwa besaran fisik kawat filamen lampu yang TETAP KONSTAN saat dipasang pada tegangan berbeda bukanlah dayanya, melainkan HAMBATANNYA: R_lampu = V_spek^2 / P_spek! Jika lampu bertuliskan "40 W / 220 V" dipasang pada tegangan 110 V (setengah tegangan spesifikasi), dayanya turun kuadratik menjadi (1/2)^2 * 40 W = 10 watt!$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.309$q$, $q$2026-12-08 23:34:05.309$q$),
(169, $q$fb2b9305-88a5-4be3-a236-95fe0908eee2$q$, 40, $q$CODE$q$, $q$1. Hukum Kirchhoff & Tegangan Jepit:
   - Hukum I  : Sigma I_masuk = Sigma I_keluar
   - Hukum II : Sigma E + Sigma (I * (R + r)) = 0
   - Beda Potensial Antara 2 Titik V_AB = Sigma E_(A->B) + Sigma (I * R)_(A->B)

2. Metode Cepat 2 Loop Paralel (Metode Tegangan Simpul Millman):
   Misal 3 cabang paralel antara simpul atas A dan simpul bawah B (set V_B = 0):
   V_A = [ (E1/R1) + (E2/R2) + (E3/R3) ] / [ (1/R1) + (1/R2) + (1/R3) ]
   (Beri tanda +E jika kutub positif menghadap simpul A; hemat eliminasi 3 persamaan!)

3. Daya & Spesifikasi Alat Listrik:
   - P = V * I = I^2 * R = V^2 / R       |   Energi W = P * t (joule)
   - Lampu (P_0, V_0) dipasang pada V_baru ==> P_baru = (V_baru / V_0)^2 * P_0$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:05.309$q$, $q$2026-12-08 23:34:05.309$q$),
(170, $q$3a608bf1-a75b-4fd4-bdac-95ba8a942f06$q$, 40, $q$CALLOUT$q$, $q$Jika dua lampu (60 W / 220 V dan 20 W / 220 V) dirangkai SERI lalu dihubungkan ke sumber 220 V, lampu manakah yang menyala lebih terang? Jawabannya lampu 20 W! Karena pada rangkaian seri arus I sama besar (P = I^2 * R), lampu berdaya label lebih kecil justru memiliki hambatan R = V^2/P tiga kali lebih besar sehingga menyerap daya nyata lebih besar.$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:05.309$q$, $q$2026-12-08 23:34:05.309$q$),
(171, $q$0b8cf2f8-c147-462b-9db4-a190c4f19f2c$q$, 40, $q$TEXT$q$, $q$Soal:
Sebuah rangkaian tertutup tunggal terdiri atas dua sumber tegangan E1 = 18 V (hambatan dalam r1 = 1 ohm) dan E2 = 6 V (hambatan dalam r2 = 1 ohm) yang dipasang saling berlawanan arah dorong GGL-nya, dihubungkan seri dengan dua resistor luar R1 = 4 ohm dan R2 = 6 ohm. Daya listrik yang terdisipasi pada resistor R2 adalah...
A. 3,0 watt
B. 4,0 watt
C. 6,0 watt
D. 9,0 watt
E. 12,0 watt

Pembahasan:
1. Karena kedua sumber tegangan dipasang saling berlawanan pada satu loop tunggal dan E1 > E2, arah arus nyata didorong oleh E1 dengan GGL efektif sebesar E_total = E1 - E2 = 18 - 6 = 12 V.
2. Jumlahkan seluruh hambatan luar maupun hambatan dalam pada loop seri: R_total = r1 + r2 + R1 + R2 = 1 + 1 + 4 + 6 = 12 ohm.
3. Berdasarkan Hukum II Kirchhoff: I = E_total / R_total = 12 V / 12 ohm = 1,0 A.
4. Hitung daya disipasi khusus pada resistor R2 = 6 ohm: P2 = I^2 * R2 = (1,0)^2 * 6 = 6,0 watt.
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:05.309$q$, $q$2026-12-08 23:34:05.309$q$),
(172, $q$b9bddfce-8dfc-4ab4-a816-af192616f49c$q$, 41, $q$TEXT$q$, $q$Mol adalah satuan jembatan pusat di seluruh perhitungan kimia kuantitatif. Baik soal memberikan massa zat dalam gram, volume gas pada keadaan standar STP (0 derajat Celsius, 1 atm), jumlah partikel molekul, maupun molaritas larutan, langkah pertama Anda selalu sama: konversikan data awal menjadi jumlah MOL terlebih dahulu, lalu setarakan koefisien persamaan reaksinya! Ingat bahwa perbandingan koefisien reaksi kimia setara menyatakan perbandingan mol zat yang bereaksi dan terbentuk, BUKAN perbandingan massa dalam gram.

Apabila soal memberikan jumlah mol mula-mula untuk DUA atau lebih pereaksi sekaligus, Anda tidak boleh sembarang memilih salah satu pereaksi sebagai patokan produk. Tentukan Pereaksi Pembatas (zat yang habis bereaksi paling dulu) dengan cara membagi mol mula-mula masing-masing pereaksi terhadap koefisien reaksinya (n_mula / koefisien). Zat yang menghasilkan hasil bagi TERKECIL adalah Pereaksi Pembatas, dan seluruh perhitungan mol produk wajib mengacu pada mol Pereaksi Pembatas tersebut.

Untuk menentukan rumus empiris senyawa dari persentase massa unsur penyusunnya (misalnya C, H, dan O), anggap sampel bermassa total 100 gram lalu bagi massa tiap unsur dengan massa atom relatifnya (Ar) untuk mendapatkan rasio mol bilangan bulat paling sederhana.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.392$q$, $q$2026-12-08 23:34:05.392$q$),
(173, $q$86889903-ec61-4a2e-96e5-fc0155b6665a$q$, 41, $q$VIDEO$q$, NULL, $q$https://www.youtube.com/embed/FSyAehMdpyI$q$, $q$Penjelasan konsep dasar stoikiometri, penyetaraan reaksi, dan hubungan mol terhadap massa zat$q$, 2, $q$2026-12-08 23:34:05.392$q$, $q$2026-12-08 23:34:05.392$q$),
(174, $q$e069b38e-2b3e-48ce-a40f-12e1f964d301$q$, 41, $q$CODE$q$, $q$Jembatan 4 Arah Konsep Mol (n):
- Dari Massa (gram)       : n = massa / Mr   (atau Ar)
- Dari Larutan (M, V)     : n = M * V_liter  (atau mmol = M * V_mL)
- Dari Gas STP (0 C, 1atm): n = V_gas / 22,4 | Gas Ideal Umum : P * V = n * R * T
- Dari Jumlah Partikel X  : n = X / (6,02 * 10^23)

Algoritma Pereaksi Pembatas (Reaksi: a A + b B -> c C):
1. Hitung rasio uji: (n_A / a) dan (n_B / b).
2. Pilih nilai TERKECIL sebagai Pereaksi Pembatas (misal A).
3. Hitung mol produk: n_C = (c / a) * n_A.$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 3, $q$2026-12-08 23:34:05.392$q$, $q$2026-12-08 23:34:05.392$q$),
(175, $q$abfd35de-60de-4ace-bdb6-429f080562f2$q$, 41, $q$CALLOUT$q$, $q$Hasil bagi (mol / koefisien) HANYA digunakan sementara di kertas coretan untuk menunjuk siapa pereaksi pembatasnya! Saat mengisi baris Bereaksi (R) di tabel MRS, gunakan kembali mol asli pereaksi pembatas lalu kalikan rasio koefisien zat lain.$q$, NULL, $q$PERINGATAN$q$, 4, $q$2026-12-08 23:34:05.392$q$, $q$2026-12-08 23:34:05.392$q$),
(176, $q$dc01d185-5dc2-4465-8419-fbd56d7e09b1$q$, 41, $q$TEXT$q$, $q$Soal:
Sebanyak 5,4 gram logam aluminium (Ar Al = 27) dimasukkan ke dalam 200 mL larutan asam sulfat H2SO4 2 M hingga reaksi berlangsung sempurna menurut persamaan:
2 Al(s) + 3 H2SO4(aq) -> Al2(SO4)3(aq) + 3 H2(g)
Volume gas hidrogen yang dihasilkan apabila diukur pada keadaan standar (STP, Vm = 22,4 L/mol) adalah...
A. 2,24 liter
B. 4,48 liter
C. 6,72 liter
D. 8,96 liter
E. 11,20 liter

Pembahasan:
1. Hitung jumlah mol mula-mula kedua pereaksi:
   - n(Al) = 5,4 / 27 = 0,20 mol.
   - n(H2SO4) = 0,200 L * 2 M = 0,40 mol.
2. Tentukan pereaksi pembatas dengan membagi mol terhadap koefisien:
   - Uji Al : 0,20 / 2 = 0,100 (lebih kecil -> Al adalah pereaksi pembatas!).
   - Uji H2SO4 : 0,40 / 3 = 0,133 (bersisa).
3. Hitung mol gas H2 berdasarkan mol Al: n(H2) = (koef H2 / koef Al) * n(Al) = (3 / 2) * 0,20 = 0,30 mol.
4. Konversi ke volume STP: V(H2) = 0,30 mol * 22,4 L/mol = 6,72 liter.
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 5, $q$2026-12-08 23:34:05.392$q$, $q$2026-12-08 23:34:05.392$q$),
(177, $q$ebcb140b-096f-402e-8ae1-93bf420203c8$q$, 42, $q$TEXT$q$, $q$Kesetimbangan kimia bersifat dinamis: pada tingkat mikroskopis reaksi maju dan reaksi balik terus berlangsung dengan laju yang tepat sama besar (v_kanan = v_kiri), sehingga konsentrasi makroskopis seluruh spesi tampak tetap. Aturan paling krusial dalam menuliskan rumus tetapan kesetimbangan konsentrasi (Kc) maupun tekanan parsial (Kp) adalah memeriksa FASA ZAT! Dalam persamaan Kc, hanya fasa GAS (g) dan LARUTAN BERAIR (aq) yang dimasukkan; zat padat murni (s) dan cairan murni (l) memiliki aktivitas tetap bernilai 1 sehingga WAJIB DIABAIKAN. Lebih ketat lagi, dalam persamaan Kp hanya fasa GAS (g) yang boleh masuk!

Asas Le Chatelier menyatakan bahwa apabila sistem setimbang diberi aksi gangguan luar, sistem akan bergeser ke arah yang meminimalkan gangguan tersebut. Jika volume wadah diperkecil (tekanan diperbesar), kesetimbangan bergeser ke ruas dengan jumlah koefisien FASA GAS lebih kecil. Jika suhu dinaikkan, kesetimbangan bergeser ke arah reaksi ENDOTERM (Delta H > 0) untuk menyerap tambahan kalor tersebut; sebaliknya jika suhu diturunkan, kesetimbangan bergeser ke arah reaksi EKSOTERM (Delta H < 0).

Ingat satu prinsip emas yang sering menjebak di ujian PTN: perubahan konsentrasi, tekanan, maupun volume memang menggeser posisi kesetimbangan, TETAPI sama sekali TIDAK mengubah nilai angka Kc maupun Kp! Satu-satunya faktor yang dapat mengubah nilai angka tetapan kesetimbangan Kc dan Kp adalah perubahan SUHU. Adapun penambahan katalis mempercepat tercapainya kesetimbangan tanpa menggeser arah maupun mengubah nilai Kc.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.430$q$, $q$2026-12-08 23:34:05.430$q$),
(178, $q$8bbb60ea-18ae-4482-8332-9664d6d4bfd6$q$, 42, $q$CODE$q$, $q$Reaksi Setimbang Gas: p A(g) + q B(s) <=> r C(g) + s D(g)
- Kc = ([C]^r * [D]^s) / [A]^p     [Zat padat B(s) DIABAIKAN! Ingat [X] = mol_setimbang / Volume_wadah]
- Kp = (P_C^r * P_D^s) / P_A^p     [Dengan P_i = (mol_gas_i / mol_total_gas) * P_total]
- Hubungan Kp dan Kc : Kp = Kc * (R * T)^(Delta n_gas),  Delta n_gas = (r + s) - p

Ringkasan Pergeseran Asas Le Chatelier:
- Konsentrasi zat X ditambah   ==> Geser MENJAUHI ruas X
- Volume diperkecil (P naik)   ==> Geser ke jumlah koefisien GAS LEBIH KECIL
- Suhu dinaikkan (T naik)      ==> Geser ke ruas ENDOTERM (nilai Kc ikut berubah!)
- Katalis ditambahkan          ==> TIDAK menggeser kesetimbangan (hanya lebih cepat tercapai)$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:05.430$q$, $q$2026-12-08 23:34:05.430$q$),
(179, $q$2e5a0698-4dfa-40d8-bdbf-fc9f7855da72$q$, 42, $q$CALLOUT$q$, $q$Jangan lupa membagi mol keadaan setimbang (baris S) dengan VOLUME WADAH (V liter) sebelum memasukkannya ke rumus Kc! Kesalahan paling sering terjadi saat V = 2 L atau 5 L tetapi siswa langsung memangkatkan angka mol ke rumus Kc.$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:05.430$q$, $q$2026-12-08 23:34:05.430$q$),
(180, $q$2ca83cd7-e85e-4c94-a6df-c4cd3be01149$q$, 42, $q$TEXT$q$, $q$Soal:
Ke dalam bejana tertutup bervolume 2 liter dimasukkan 4 mol gas SO3 lalu dipanaskan hingga tercapai kesetimbangan:
2 SO3(g) <=> 2 SO2(g) + O2(g)
Jika pada keadaan setimbang masih tersisa 2 mol gas SO3, nilai tetapan kesetimbangan konsentrasi (Kc) pada suhu tersebut adalah...
A. 0,25
B. 0,50
C. 1,00
D. 2,00
E. 4,00

Pembahasan:
1. Susun tabel MRS dalam satuan mol:
   - Mula-mula (M) : SO3 = 4 mol, SO2 = 0 mol, O2 = 0 mol.
   - Setimbang (S) : SO3 tersisa 2 mol -> berarti SO3 yang bereaksi (R) adalah 4 - 2 = 2 mol.
   - Sesuai rasio koefisien 2 : 2 : 1, terbentuk SO2 = 2 mol dan O2 = 1 mol pada keadaan setimbang.
2. Ubah mol setimbang menjadi konsentrasi molaritas (bagi dengan V = 2 liter!):
   [SO3] = 2 mol / 2 L = 1,0 M;  [SO2] = 2 mol / 2 L = 1,0 M;  [O2] = 1 mol / 2 L = 0,5 M.
3. Hitung nilai Kc: Kc = ([SO2]^2 * [O2]) / [SO3]^2 = (1,0^2 * 0,5) / (1,0^2) = 0,50.
Jawaban: B$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:05.430$q$, $q$2026-12-08 23:34:05.430$q$),
(181, $q$d8edc2d4-7898-4760-ac69-2551152b54de$q$, 43, $q$TEXT$q$, $q$Kebingungan terbesar siswa SMA ketika mencampurkan larutan asam dan basa (misalnya CH3COOH dengan NaOH, atau NH3 dengan HCl) adalah memutuskan rumus mana yang harus dipakai: rumus asam/basa kuat biasa, rumus Larutan Penyangga (Buffer), atau rumus Hidrolisis Garam? Jawabannya TIDAK PERNAH ditebak dari judul soal, melainkan ditentukan 100 persen oleh apa yang TERSISA pada baris terakhir (baris S) tabel MRS (Mula-mula, Reaksi, Sisa)!

Aturan keputusan baris S sangat tegas dan berlaku universal:
1. Apabila pada baris S masih TERSISA asam lemah (atau basa lemah) BERSAMA garam konjugasinya sementara spesi kuatnya habis (0), maka sistem tersebut adalah LARUTAN PENYANGGA (BUFFER). Gunakan [H+] = Ka * (mol_asam_sisa / mol_basa_konjugasi) tanpa perlu membagi volume campuran karena volumenya saling mencoret!
2. Apabila pada baris S KEDUA pereaksi asam dan basa sama-sama HABIS (0 dan 0) sehingga hanya tersisa garam hasil reaksi antara lemah dan kuat, maka sistem tersebut mengalami HIDROLISIS GARAM. Di sini Anda WAJIB membagi mol garam dengan VOLUME TOTAL CAMPURAN (V_asam + V_basa) untuk memperoleh konsentrasi molar ion terhidrolisis sebelum masuk ke rumus akar sqrt((Kw / Ka) * M_ion).
3. Apabila pada baris S yang tersisa justru ASAM KUAT atau BASA KUAT, abaikan kontribusi spesi lemah dan hitung pH langsung dari molaritas sisa spesi kuat dibagi volume total campuran.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.471$q$, $q$2026-12-08 23:34:05.471$q$),
(182, $q$f50435b2-2612-4571-b5ea-c346073e3466$q$, 43, $q$IMAGE$q$, NULL, $q$/diagrams/kimia-tabel-mrs-buffer.svg$q$, $q$Pohon keputusan penentuan pH campuran asam-basa berdasarkan baris Sisa pada tabel MRS$q$, 2, $q$2026-12-08 23:34:05.471$q$, $q$2026-12-08 23:34:05.471$q$),
(183, $q$de6b1dd2-45da-40c2-a57b-c217c52ad4b1$q$, 43, $q$CODE$q$, $q$Keputusan Baris Sisa (S) Tabel MRS (Campuran Lemah + Kuat):
1. Sisa LEMAH + GARAM (Kuat Habis) ===> BUFFER (Penyangga):
   - Penyangga Asam : [H+]  = Ka * (n_asam_sisa / n_basa_konjugasi)   [Hati-hati valensi garam (CH3COO)2Ca -> x2!]
   - Penyangga Basa : [OH-] = Kb * (n_basa_sisa / n_asam_konjugasi)

2. Asam HABIS & Basa HABIS (Hanya Sisa GARAM) ===> HIDROLISIS:
   - Garam dari Asam Lemah + Basa Kuat (sifat BASA, pH > 7):
     [OH-] = sqrt( (Kw / Ka) * [Anion_Garam] ),  dengan [Anion] = (valensi * mmol_garam) / V_total_mL
   - Garam dari Basa Lemah + Asam Kuat (sifat ASAM, pH < 7):
     [H+]  = sqrt( (Kw / Kb) * [Kation_Garam] )

3. Sisa ASAM KUAT / BASA KUAT ===> Dominasi Spesi Kuat:
   - [H+] = (a * mmol_asam_kuat_sisa) / V_total_mL$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 3, $q$2026-12-08 23:34:05.471$q$, $q$2026-12-08 23:34:05.471$q$),
(184, $q$b60bd08d-f8c7-4013-b81c-007a07a7d30f$q$, 43, $q$CALLOUT$q$, $q$Waspadai garam bervalensi dua seperti kalsium asetat Ca(CH3COO)2 atau amonium sulfat (NH4)2SO4! Satu mol Ca(CH3COO)2 mengandung DUA mol ion basa konjugasi CH3COO-, sehingga baik pada rumus Buffer maupun Hidrolisis konsentrasi/mol ion konjugasinya wajib dikalikan 2!$q$, NULL, $q$PERINGATAN$q$, 4, $q$2026-12-08 23:34:05.471$q$, $q$2026-12-08 23:34:05.471$q$),
(185, $q$bbe637f2-c22c-4467-bade-9d74662f99b2$q$, 43, $q$TEXT$q$, $q$Soal:
Sebanyak 100 mL larutan asam asetat CH3COOH 0,3 M (Ka = 1,0 * 10^(-5)) dicampurkan dengan 100 mL larutan natrium hidroksida NaOH 0,1 M. Nilai pH larutan campuran yang terbentuk adalah...
A. 5 - log 3
B. 5 - log 2
C. 5
D. 5 + log 2
E. 9

Pembahasan:
1. Hitung jumlah milimol mula-mula (M):
   - n(CH3COOH) = 100 mL * 0,3 M = 30 mmol.
   - n(NaOH) = 100 mL * 0,1 M = 10 mmol.
2. Reaksikan: CH3COOH + NaOH -> CH3COONa + H2O. NaOH (10 mmol) habis sebagai pereaksi pembatas.
3. Cek baris Sisa (S): tersisa CH3COOH = 30 - 10 = 20 mmol, NaOH = 0 mmol, dan terbentuk CH3COONa = 10 mmol. Karena tersisa asam lemah beserta garam basa konjugasinya, terbentuk LARUTAN PENYANGGA ASAM.
4. Hitung [H+] = Ka * (n_asam / n_garam) = 10^(-5) * (20 / 10) = 2 * 10^(-5) M.
5. Maka pH = -log(2 * 10^(-5)) = 5 - log 2.
Jawaban: B$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 5, $q$2026-12-08 23:34:05.471$q$, $q$2026-12-08 23:34:05.471$q$),
(186, $q$cb16b7db-6d80-4190-aeda-0e90f9fa8816$q$, 44, $q$TEXT$q$, $q$Titrasi asam-basa memadukan seluruh konsep stoikiometri larutan dalam satu kurva perubahan pH. Titik Ekuivalen adalah kondisi stoikiometris saat jumlah mol ekivalen asam tepat sama dengan jumlah mol ekivalen basa (a * Ma * Va = b * Mb * Vb). Jangan anggap titik ekuivalen selalu berada di pH = 7! Titik ekuivalen hanya bernilai pH = 7 pada titrasi Asam Kuat dengan Basa Kuat. Pada titrasi Asam Lemah oleh Basa Kuat, titik ekuivalen terjadi pada pH > 7 (sekitar 8,5 hingga 9) karena garam yang terbentuk terhidrolisis sebagian menghasilkan ion OH-, sehingga indikator yang tepat adalah fenolftalein (trayek pH 8,3 - 10,0). Sebaliknya, titrasi Basa Lemah oleh Asam Kuat mencapai titik ekuivalen pada pH < 7 (sekitar 5 - 6).

Selain titik ekuivalen, perhatikan daerah datar landai di tengah kurva titrasi asam lemah oleh basa kuat (tepat saat volume basa kuat yang ditambahkan baru setengah dari volume titik ekuivalen): pada titik setengah ekuivalen tersebut, mol asam lemah sisa sama persis dengan mol garam yang terbentuk, sehingga berlaku pH = pKa!

Pada topik kelarutan (s) dan hasil kali kelarutan (Ksp), garam sukar larut A_x B_y(s) <=> x A^(y+)(aq) + y B^(x-)(aq) memiliki hubungan Ksp = x^x * y^y * s^(x+y). Untuk meramalkan apakah pencampuran dua larutan akan menghasilkan endapan, hitung kuosien reaksi ion Qc dengan konsentrasi setelah pengenceran campuran: endapan mulai terbentuk hanya apabila Qc > Ksp. Kehadiran ion senama di dalam pelarut akan MEMPERKECIL kelarutan garam sukar larut sesuai Asas Le Chatelier.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.504$q$, $q$2026-12-08 23:34:05.504$q$),
(187, $q$9e421bb4-54f3-4af9-9ef8-86cb32468ff5$q$, 44, $q$CODE$q$, $q$1. Rumus Titrasi di Titik Ekuivalen:
   (valensi_asam * M_a * V_a) = (valensi_basa * M_b * V_b)
   - Kuat + Kuat         ==> Titik Ekuivalen pH = 7
   - Asam Lemah + B.Kuat ==> Titik Ekuivalen pH > 7 (hitung pakai rumus HIDROLISIS basa!)
   - Basa Lemah + A.Kuat ==> Titik Ekuivalen pH < 7 (hitung pakai rumus HIDROLISIS asam!)

2. Hubungan Kelarutan Molar (s) dengan Ksp:
   - Tipe 1:1 (AgCl, BaSO4)       : Ksp = s^2
   - Tipe 2:1 / 1:2 (PbCl2, Ag2CrO4): Ksp = 4 * s^3
   - Tipe 3:1 / 1:3 (Al(OH)3, Ag3PO4): Ksp = 27 * s^4
   - Syarat Mengendap             : Qc > Ksp  (Qc = Ksp tepat jenuh; Qc < Ksp belum mengendap)$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:05.504$q$, $q$2026-12-08 23:34:05.504$q$),
(188, $q$d15ddf36-9391-4334-b442-1f980c258a4d$q$, 44, $q$CALLOUT$q$, $q$Saat menghitung Qc pencampuran dua larutan sama volume (misalnya 50 mL AgNO3 0,02 M + 50 mL NaCl 0,02 M), konsentrasi masing-masing ion langsung TERBELAH DUA menjadi 0,01 M akibat pengenceran volume ganda 100 mL! Jangan lupa membagi dua sebelum mengalikannya.$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:05.504$q$, $q$2026-12-08 23:34:05.504$q$),
(189, $q$5a88951f-c017-4c1c-aeee-4898fcd7d509$q$, 44, $q$TEXT$q$, $q$Soal:
Sebanyak 50 mL larutan asam lemah monoprotik HA 0,2 M (Ka = 1,0 * 10^(-5)) dititrasi menggunakan larutan KOH 0,2 M. Berapakah pH larutan tepat pada saat tercapai titik ekuivalen? (Kw = 1,0 * 10^(-14))
A. 5,0
B. 7,0
C. 8,5
D. 9,0
E. 9,5

Pembahasan:
1. Tentukan volume KOH pada titik ekuivalen: M_a * V_a = M_b * V_b -> 0,2 * 50 = 0,2 * V_b -> V_b = 50 mL. Maka volume total larutan di titik ekuivalen adalah V_total = 50 + 50 = 100 mL.
2. Pada titik ekuivalen, 10 mmol HA dan 10 mmol KOH tepat habis bereaksi membentuk 10 mmol garam KA.
3. Hitung konsentrasi molar anion A- yang terhidrolisis (wajib bagi V_total = 100 mL!):
   [A-] = 10 mmol / 100 mL = 0,1 M = 10^(-1) M.
4. Gunakan rumus hidrolisis garam bersifat basa:
   [OH-] = sqrt((Kw / Ka) * [A-]) = sqrt((10^(-14) / 10^(-5)) * 10^(-1)) = sqrt(10^(-10)) = 10^(-5) M.
5. Diperoleh pOH = 5, sehingga pH = 14 - 5 = 9,0.
Jawaban: D$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:05.504$q$, $q$2026-12-08 23:34:05.504$q$),
(190, $q$f2fbeeb1-3bad-4aad-a7d5-0d5ef3d0ab6f$q$, 45, $q$TEXT$q$, $q$Sel eukariotik memiliki sistem endomembran terkoordinasi untuk menyintesis, memodifikasi, dan mengirimkan biomolekul. Jalur sekresi protein ekstraseluler (seperti hormon insulin atau enzim pencernaan) selalu mengikuti urutan baku: ribosom yang menempel pada Retikulum Endoplasma Kasar (REK) menyintesis rantai polipeptida -> vesikula transpor membawanya ke Badan Golgi untuk modifikasi glikosilasi, pemilahan, dan pengemasan -> vesikula sekretori melebur dengan membran plasma secara eksositosis. Adapun RE Halus berperan menyintesis lipid/hormon steroid dan menetralkan racun di sel hati, lisosom mencerna makromolekul intraseluler memakai enzim hidrolitik asam, sedangkan mitokondria dan kloroplas merupakan organel semiautonom bermembran ganda yang memiliki DNA sirkuler dan ribosom sendiri.

Membran plasma tersusun atas fosfolipid bilayer bersifat selektif permeabel (ekor asam lemak hidrofobik di tengah, kepala fosfat hidrofilik di luar). Transpor PASIF tidak membutuhkan energi ATP karena bergerak menuruni gradien konsentrasi: difusi sederhana (untuk molekul kecil nonpolar seperti O2 dan CO2), difusi terfasilitasi (lewat protein kanal/pembawa untuk glukosa dan ion), serta OSMOSIS. Ingat arah osmosis agar tidak pernah terbalik: molekul AIR selalu berpindah dari larutan HIPOTONIK (encer, konsentrasi zat terlarut rendah, potensial air tinggi) menuju larutan HIPERTONIK (pekat, konsentrasi zat terlarut tinggi) melewati membran semipermeabel!

Sebaliknya, Transpor AKTIF melawan gradien konsentrasi (dari rendah ke tinggi) sehingga mutlak memerlukan hidrolisis ATP, contohnya pompa ion Na+-K+ (memompa 3 ion Na+ keluar sel dan 2 ion K+ masuk sel) serta transpor makromolekul via endositosis dan eksositosis.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.558$q$, $q$2026-12-08 23:34:05.558$q$),
(191, $q$0bb35a83-dfe8-4c88-9311-e3edca1c9e3f$q$, 45, $q$VIDEO$q$, NULL, $q$https://www.youtube.com/embed/QnQe0xW_JY4$q$, $q$Tur visual struktur sel eukariotik, sistem endomembran, dan pembagian kerja antarorganel$q$, 2, $q$2026-12-08 23:34:05.558$q$, $q$2026-12-08 23:34:05.558$q$),
(192, $q$1382d9bb-7bde-4c89-b88c-fa41f8eb33cd$q$, 45, $q$CODE$q$, $q$Pembeda Organel Sel Tumbuhan vs Sel Hewan:
- KHAS TUMBUHAN : Dinding sel selulosa, Kloroplas (plastida), Vakuola sentral besar (tonoplas)
- KHAS HEWAN    : Sentrosom (sepasang sentriol), Lisosom sejati

Nasib Sel dalam Berbagai Tonisitas Larutan Luar (Arah Air Osmosis: Hipotonik -> Hipertonik):
Kondisi Larutan Luar | Sel Hewan (Eritrosit)           | Sel Tumbuhan (Berdinding Sel Kaku)
---------------------+---------------------------------+------------------------------------
HIPERTONIK (Pekat)   | Air keluar -> KRENASI (keriput) | Air keluar -> PLASMOLISIS (lepas dinding)
ISOTONIK   (Seimbang)| Bentuk normal bikonkaf          | Flaksid (lembek normal)
HIPOTONIK  (Encer)   | Air masuk  -> HEMOLISIS (pecah!)| Air masuk  -> TURGID (tegang, tak pecah)$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 3, $q$2026-12-08 23:34:05.558$q$, $q$2026-12-08 23:34:05.558$q$),
(193, $q$1a608f4d-3c3e-41db-b6f2-e8613c16b40e$q$, 45, $q$CALLOUT$q$, $q$Jangan tertukar arah difusi zat terlarut dengan arah osmosis pelarut air! Pada osmosis melewati membran semipermeabel yang menahan gula, yang berpindah adalah AIR dari ruang gula encer (hipotonik) ke ruang gula pekat (hipertonik) hingga permukaan larutan pekat naik.$q$, NULL, $q$PERINGATAN$q$, 4, $q$2026-12-08 23:34:05.558$q$, $q$2026-12-08 23:34:05.558$q$),
(194, $q$8a2eefa8-f909-463a-b78d-e860cc90ef6a$q$, 45, $q$TEXT$q$, $q$Soal:
Seorang siswa meneteskan larutan garam NaCl 10% (sangat pekat) pada preparat mikroskopik sayatan epidermis daun Rhoeo discolor berwarna ungu dan pada preparat apusan sel darah merah manusia. Perubahan mikroskopik yang akan teramati setelah beberapa menit pada masing-masing sel adalah...
A. Sel Rhoeo discolor mengalami turgid, sedangkan sel darah merah mengalami krenasi.
B. Sel Rhoeo discolor mengalami plasmolisis, sedangkan sel darah merah mengalami hemolisis.
C. Sel Rhoeo discolor mengalami plasmolisis, sedangkan sel darah merah mengalami krenasi.
D. Kedua jenis sel sama-sama pecah (lisis) akibat tekanan osmotik larutan garam.
E. Sel Rhoeo discolor tidak mengalami perubahan apa pun karena dilindungi dinding sel kedap air.

Pembahasan:
1. Larutan NaCl 10% bersifat HIPERTONIK (lebih pekat) dibandingkan cairan sitoplasma sel tumbuhan maupun cairan sel darah merah (~0,9% NaCl).
2. Akibatnya, air bergerak keluar dari dalam kedua sel menuju larutan luar secara osmosis.
3. Pada sel tumbuhan Rhoeo discolor, menyusutnya volume protoplasma membuat membran plasma terlepas dari dinding sel yang kaku; peristiwa ini disebut PLASMOLISIS.
4. Pada sel darah merah (tidak berdinding sel), keluarnya air menyebabkan sel mengerut/keriput; peristiwa ini disebut KRENASI.
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 5, $q$2026-12-08 23:34:05.558$q$, $q$2026-12-08 23:34:05.558$q$),
(195, $q$25b2b274-1b85-45d1-b6c8-5e71a8de59b0$q$, 46, $q$TEXT$q$, $q$Respirasi seluler aerob mengoksidasi 1 molekul glukosa (C6H12O6) secara bertahap menjadi 6 CO2 dan 6 H2O untuk memanen energi kimia dalam bentuk ATP. Agar tidak menghafal secara acak, pegang selalu LOKASI, SUBSTRAT MASUK, dan PRODUK KELUAR dari keempat tahapannya!

Tahap 1 adalah Glikolisis di SITOSOL (sitoplasma, berlangsung tanpa membutuhkan O2 langsung): 1 glukosa (6C) dipecah menjadi 2 asam piruvat (3C), menghasilkan laba bersih 2 ATP (fosforilasi tingkat substrat) dan 2 NADH, tanpa melepas CO2 sama sekali. Tahap 2 adalah Dekarboksilasi Oksidatif di MATRIKS MITOKONDRIA: 2 asam piruvat (3C) diubah menjadi 2 asetil-KoA (2C), melepaskan 2 molekul CO2 pertama dan menghasilkan 2 NADH (0 ATP).

Tahap 3 adalah Siklus Krebs (Siklus Asam Sitrat) yang juga terjadi di MATRIKS MITOKONDRIA: 2 asetil-KoA bergabung dengan oksaloasetat membentuk asam sitrat (6C), lalu melalui serangkaian oksidasi melepaskan 4 CO2, 2 ATP (setara GTP), 6 NADH, dan 2 FADH2. Tahap 4 adalah Rantai Transpor Elektron dan Kemiosmosis (Fosforilasi Oksidatif) pada KRISTA (membran dalam mitokondria): seluruh 10 NADH dan 2 FADH2 menyumbangkan elektronnya untuk memompa proton H+ melintasi membran dalam, menggerakkan enzim ATP sintase, sementara gas OKSIGEN (O2) berperan sebagai akseptor elektron terakhir yang mengikat H+ membentuk molekul air (H2O).$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.589$q$, $q$2026-12-08 23:34:05.589$q$),
(196, $q$2f70c04f-97a4-4827-a798-f9db91a37145$q$, 46, $q$IMAGE$q$, NULL, $q$/diagrams/biologi-respirasi-aerob.svg$q$, $q$Alur empat tahapan respirasi aerob dari sitosol ke matriks dan krista mitokondria beserta neraca ATP$q$, 2, $q$2026-12-08 23:34:05.589$q$, $q$2026-12-08 23:34:05.589$q$),
(197, $q$7229ea88-45f3-43ba-b48a-c5ed23395bcf$q$, 46, $q$CODE$q$, $q$Tabel Neraca Lengkap Respirasi Aerob (Per 1 Molekul Glukosa):
Tahap                  | Lokasi               | Input Utama    | Output Langsung
-----------------------+----------------------+----------------+-----------------------------
1. Glikolisis          | Sitosol (Sitoplasma) | 1 Glukosa (6C) | 2 Piruvat, 2 ATP, 2 NADH
2. Dekarboksilasi Oks. | Matriks Mitokondria  | 2 Piruvat (3C) | 2 Asetil-KoA, 2 CO2, 2 NADH
3. Siklus Krebs        | Matriks Mitokondria  | 2 Asetil-KoA   | 4 CO2, 2 ATP, 6 NADH, 2 FADH2
4. Transpor Elektron   | Krista (Membran Dlm) | 10 NADH,2 FADH2| ~32-34 ATP + 6 H2O (butuh O2!)

Fermentasi (Anaerob di Sitosol, hanya 2 ATP bersih, tujuan: regenerasi NAD+!):
- Fermentasi Alkohol (Ragi/Saccharomyces): Glukosa -> 2 Etanol + 2 CO2 + 2 ATP
- Fermentasi Asam Laktat (Sel Otot)      : Glukosa -> 2 Asam Laktat + 2 ATP (TANPA gas CO2!)$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 3, $q$2026-12-08 23:34:05.589$q$, $q$2026-12-08 23:34:05.589$q$),
(198, $q$573e5bf9-3fe3-4650-90e9-bc6bc3a54077$q$, 46, $q$CALLOUT$q$, $q$Pertanyaan jebakan favorit TKA Biologi: "Pada tahapan manakah gas O2 digunakan secara langsung dan gas CO2 dilepaskan?" Ingat: CO2 sudah habis dilepaskan di Dekarboksilasi Oksidatif (2 CO2) dan Siklus Krebs (4 CO2), sedangkan O2 BARU masuk di tahap paling akhir (Transpor Elektron) untuk membentuk H2O!$q$, NULL, $q$TIP$q$, 4, $q$2026-12-08 23:34:05.589$q$, $q$2026-12-08 23:34:05.589$q$),
(199, $q$b27b51e7-bd73-434f-a1d2-dcdc3846c391$q$, 46, $q$TEXT$q$, $q$Soal:
Apabila pasokan oksigen ke dalam sel eukariotik tiba-tiba dihentikan, rantai transpor elektron di krista mitokondria berhenti bekerja. Mengapa sel otot rangka manusia tetap mampu menjalankan glikolisis untuk waktu singkat melalui fermentasi asam laktat?
A. Karena asam laktat dapat langsung masuk ke siklus Krebs menghasilkan 6 FADH2 tanpa oksigen.
B. Karena perubahan asam piruvat menjadi asam laktat mengoksidasi kembali NADH menjadi NAD+ sehingga glikolisis tidak terhenti.
C. Karena fermentasi asam laktat melepaskan gas CO2 yang memutar enzim ATP sintase di sitosol.
D. Karena asam laktat memecah molekul air menjadi oksigen bebas di dalam sitoplasma.
E. Karena fermentasi asam laktat menghasilkan 36 ATP per glukosa tanpa memerlukan mitokondria.

Pembahasan:
1. Glikolisis membutuhkan pasokan koenzim NAD+ teroksidasi untuk mengubah gliseraldehida-3-fosfat dan menghasilkan 2 ATP bersih.
2. Saat transpor elektron berhenti akibat ketiadaan O2, NADH menumpuk dan stok NAD+ terancam habis.
3. Fermentasi asam laktat mereduksi asam piruvat menjadi asam laktat menggunakan elektron dari NADH, sehingga NAD+ terbentuk kembali (diregenerasi) dan glikolisis tetap dapat berjalan menghasilkan 2 ATP darurat (tanpa melepaskan CO2).
Jawaban: B$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 5, $q$2026-12-08 23:34:05.589$q$, $q$2026-12-08 23:34:05.589$q$),
(200, $q$448771db-6981-4021-bccc-4321d8481577$q$, 47, $q$TEXT$q$, $q$Fotosintesis merupakan reaksi anabolisme pengubahan energi cahaya menjadi energi ikatan kimia glukosa di dalam kloroplas melalui dua rangkaian reaksi yang saling bergantung: Reaksi Terang di MEMBRAN TILAKOID (grana) dan Siklus Calvin (Reaksi Gelap) di STROMA. Fakta eksperimen isotop O-18 yang wajib Anda ingat: seluruh gas oksigen (O2) yang dilepaskan tumbuhan ke udara berasal dari pemecahan molekul AIR (fotolisis H2O) pada Reaksi Terang, BUKAN berasal dari pemecahan gas CO2!

Dalam Reaksi Terang, aliran elektron nonsiklik melibatkan Fotosistem II (P680) dan Fotosistem I (P700): fotolisis H2O menyuplai elektron pengganti bagi P680 sambil membebaskan O2, lalu aliran elektron membentuk ATP dan mereduksi NADP+ menjadi NADPH. Adapun aliran elektron siklik hanya melibatkan Fotosistem I (P700) dan hanya menghasilkan ATP tambahan tanpa NADPH maupun O2. Selanjutnya, ATP dan NADPH tersebut dikirim ke Stroma untuk menggerakkan tiga langkah Siklus Calvin: (1) Fiksasi CO2 oleh molekul RuBP (5C) yang dikatalisis enzim RuBisCO membentuk PGA (3C), (2) Reduksi PGA menjadi PGAL/G3P menggunakan ATP dan NADPH, serta (3) Regenerasi RuBP kembali dari sebagian besar PGAL.

Pada cuaca panas-kering saat stomata menutup, enzim RuBisCO pada tumbuhan C3 (padi, gandum) mudah salah mengikat O2 alih-alih CO2 (peristiwa merugikan bernama fotorespirasi). Tumbuhan C4 (jagung, tebu) mengatasinya dengan pemisahan RUANG: mengikat CO2 lebih dulu di sel mesofil memakai enzim PEP karboksilase (yang sangat spesifik terhadap CO2), lalu mengirimkannya ke sel seludang pembuluh untuk menjalani Siklus Calvin. Sementara itu, tumbuhan CAM (kaktus, nanas) melakukan pemisahan WAKTU: membuka stomata dan mengikat CO2 pada MALAM hari menjadi asam malat di vakuola, lalu menjalankan Siklus Calvin pada SIANG hari saat stomata tertutup.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.629$q$, $q$2026-12-08 23:34:05.629$q$);
INSERT INTO "lesson_content_blocks" ("id", "uuid", "lesson_id", "block_type", "text_content", "media_url", "caption", "order_index", "created_at", "updated_at") VALUES
(201, $q$04a8e545-a03d-4c14-81d4-b9e7fb28811c$q$, 47, $q$CODE$q$, $q$1. Reaksi Terang (Membran Tilakoid / Grana):
   - Nonsiklik (PS II P680 + PS I P700) : Input H2O + cahaya  ==> Output O2 + ATP + NADPH
   - Siklik    (Hanya PS I P700)        : Input cahaya        ==> Output HANYA ATP (tanpa O2/NADPH)

2. Siklus Calvin / Reaksi Gelap (Stroma, butuh ATP & NADPH dari Reaksi Terang):
   - Tahap 1 Fiksasi    : CO2 + RuBP (5C) --[enzim RuBisCO]--> 2 PGA (3C)
   - Tahap 2 Reduksi    : PGA + ATP + NADPH                 --> PGAL / G3P (bahan baku glukosa)
   - Tahap 3 Regenerasi : 5 dari 6 PGAL + ATP               --> membentuk kembali RuBP

3. Adaptasi Fiksasi Karbon:
   - C3 (Padi, Kedelai) : Langsung RuBisCO di mesofil (rawan fotorespirasi saat terik)
   - C4 (Jagung, Tebu)  : Pisah RUANG -> PEP karboksilase (mesofil) lalu RuBisCO (seludang pembuluh)
   - CAM (Kaktus, Nanas): Pisah WAKTU -> Fiksasi CO2 MALAM hari, Siklus Calvin SIANG hari$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:05.629$q$, $q$2026-12-08 23:34:05.629$q$),
(202, $q$fca83ed0-3bfe-423f-ab7e-b44ca0593f00$q$, 47, $q$CALLOUT$q$, $q$Istilah "Reaksi Gelap" untuk Siklus Calvin sering menyesatkan siswa seolah-olah reaksi tersebut hanya terjadi pada malam hari di kegelapan! Faktanya, pada tanaman C3 dan C4, Siklus Calvin berlangsung pada SIANG hari karena terus membutuhkan pasokan segar ATP dan NADPH dari Reaksi Terang.$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:05.629$q$, $q$2026-12-08 23:34:05.629$q$),
(203, $q$7bfc26d1-1db2-41ac-8859-6f73ddcabb5e$q$, 47, $q$TEXT$q$, $q$Soal:
Mengapa tanaman jagung (Zea mays, tumbuhan C4) mampu mempertahankan laju fotosintesis bersih yang jauh lebih tinggi dibandingkan tanaman padi (Oryza sativa, tumbuhan C3) pada kondisi intensitas cahaya terik dan suhu lingkungan tinggi?
A. Tanaman jagung membuka stomatanya hanya pada malam hari untuk menyimpan asam malat di vakuola.
B. Tanaman jagung tidak menggunakan enzim RuBisCO maupun Siklus Calvin dalam pembentukan glukosa.
C. Enzim PEP karboksilase di sel mesofil jagung memiliki afinitas tinggi terhadap CO2 dan memompa karbon ke sel seludang pembuluh sehingga menekan fotorespirasi.
D. Kloroplas tanaman jagung mampu memecah gas CO2 secara langsung melalui fotolisis tanpa memerlukan air.
E. Tanaman jagung hanya menjalankan fotofosforilasi siklik sehingga tidak membutuhkan molekul NADPH.

Pembahasan:
1. Jagung adalah tumbuhan C4 (bukan CAM; membuka stomata malam hari di Opsi A adalah ciri CAM seperti kaktus/nanas).
2. Tumbuhan C4 tetap menggunakan Siklus Calvin dan RuBisCO, tetapi melokalisasinya di dalam sel seludang pembuluh (anatomi Kranz) yang terlindung dari kadar O2 tinggi.
3. Di sel mesofil luar, enzim PEP karboksilase menangkap CO2 dengan efisiensi tinggi tanpa terganggu O2, lalu memompanya sebagai senyawa 4-karbon ke seludang pembuluh sehingga fotorespirasi berhasil ditekan.
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:05.629$q$, $q$2026-12-08 23:34:05.629$q$),
(204, $q$9471ac78-ceae-433c-ac49-f978eccc6450$q$, 48, $q$TEXT$q$, $q$Aliran informasi genetik dalam Dogma Sentral Biologi Molekuler mengalir dari DNA menuju RNA melalui TRANSKRIPSI (di dalam nukleus pada sel eukariotik), lalu dari mRNA menuju rantai polipeptida/asam amino melalui TRANSLASI (di ribosom sitoplasma/RE Kasar). Kesalahan nomor satu dalam menjawab soal urutan basa nitrogen sintesis protein adalah tidak memeriksa label untai DNA yang diberikan soal! Untai DNA yang dibaca langsung oleh enzim RNA polimerase dari arah 3' ke 5' memiliki empat nama sinonim: untai CETAKAN (template), ANTISENSE, atau NON-CODING. Sebaliknya, untai pasangannya (arah 5' ke 3') disebut untai SENSE atau CODING.

Aturan pasangan basa komplementer sangat sederhana: pada DNA berlaku A-T dan G-C, sedangkan pada RNA tidak terdapat timin (T) melainkan digantikan oleh urasil (U)! Akibatnya, urutan kodon mRNA (5' -> 3') merupakan komplemen dari DNA template (3' -> 5'), dan sekaligus SAMA PERSIS dengan urutan DNA coding/sense kecuali setiap huruf T diganti menjadi U! Sementara itu, antikodon pada tRNA adalah komplemen dari kodon mRNA. Ingat selalu bahwa pembacaan tabel kamus asam amino SELALU didasarkan pada triplet KODON mRNA (bukan antikodon tRNA)!

Dalam genetika persilangan Hukum I Mendel (segregasi alel) dan Hukum II Mendel (asortasi bebas dua gen tidak terpaut), hindari menggambar papan catur Punnett 16 kotak untuk dihibrid! Pecahlah persilangan dihibrid (misalnya AaBb x AaBb) menjadi perkalian peluang dua monohibrid independen (Aa x Aa dikalikan Bb x Bb). Teknik perkalian peluang ini jauh lebih cepat dan tahan salah hitung, bahkan untuk trihibrid sekalipun.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.651$q$, $q$2026-12-08 23:34:05.651$q$),
(205, $q$25472914-27da-419e-bfcb-7b452f37a479$q$, 48, $q$CODE$q$, $q$Kunci Cepat Urutan Basa Sintesis Protein:
- DNA Sense / Coding      (5' -> 3') :  5' - ATG  CCT  GTA  TGA - 3'
- DNA Antisense / Template(3' -> 5') :  3' - TAC  GGA  CAT  ACT - 5'  [Dibaca RNA Polimerase]
- Kodon mRNA / dRNA       (5' -> 3') :  5' - AUG  CCU  GUA  UGA - 3'  [ACUAN TABEL ASAM AMINO!]
- Antikodon tRNA          (3' -> 5') :  3' - UAC  GGA  CAU  ACU - 5'
  (Cek kilat: mRNA == DNA Sense dengan T -> U;  Antikodon tRNA == DNA Template dengan T -> U!)

Rasio Fenotipe F2 Dihibrid (AaBb x AaBb = 9 : 3 : 3 : 1) & Penyimpangan Semu:
- Kriptomeri (9:3:4) | Epistasis Dominan (12:3:1) | Komplementer (9:7) | Polimeri (15:1)
- Jumlah Macam Gamet = 2^n  (n = banyaknya pasangan alel heterozigot, selama gen bebas)$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:05.651$q$, $q$2026-12-08 23:34:05.651$q$),
(206, $q$4e8f3d65-5f7c-4ea4-ba6d-ee89c922e5f4$q$, 48, $q$CALLOUT$q$, $q$Jika soal menyajikan tabel daftar "Kodon dan Asam Amino" lalu meminta urutan asam amino dari sepotong DNA Template, JANGAN mencocokkan antikodon tRNA ke tabel tersebut! Tabel kamus genetik adalah milik KODON mRNA (dengan kodon start AUG = Metionin).$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:05.651$q$, $q$2026-12-08 23:34:05.651$q$),
(207, $q$e32a205f-5260-4753-8b6c-bd63b5176276$q$, 48, $q$TEXT$q$, $q$Soal:
Sepotong untai DNA cetakan (template/antisense) memiliki urutan basa nitrogen: 3'-TAC GGA CAT-5'. Diketahui kamus kodon mRNA: AUG = Metionin, UAC = Tirosin, CCU = Prolin, GGA = Glisin, GUA = Valin, CAU = Histidin. Urutan tiga asam amino yang disintesis beserta urutan antikodon tRNA kedua yang terlibat adalah...
A. Metionin - Prolin - Valin ; antikodon tRNA kedua 3'-GGA-5'
B. Metionin - Glisin - Histidin ; antikodon tRNA kedua 3'-CCU-5'
C. Tirosin - Glisin - Histidin ; antikodon tRNA kedua 3'-GGA-5'
D. Metionin - Prolin - Valin ; antikodon tRNA kedua 5'-CCU-3'
E. Tirosin - Prolin - Valin ; antikodon tRNA kedua 3'-CAU-5'

Pembahasan:
1. Transkripsikan DNA template (3'-TAC GGA CAT-5') menjadi kodon mRNA komplementer (A->U, T->A, C->G, G->C):
   mRNA = 5'-AUG CCU GUA-3'.
2. Terjemahkan berdasarkan kamus KODON mRNA:
   - AUG = Metionin
   - CCU = Prolin
   - GUA = Valin
   Urutan polipeptidanya adalah Metionin - Prolin - Valin.
3. Kodon kedua pada mRNA adalah 5'-CCU-3', sehingga antikodon komplementer pada tRNA kedua adalah 3'-GGA-5'.
Jawaban: A$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:05.651$q$, $q$2026-12-08 23:34:05.651$q$),
(208, $q$528bec3e-64f8-4ae0-be54-c39bd8c92792$q$, 49, $q$TEXT$q$, $q$Fondasi terpenting dalam membaca grafik mekanisme pasar adalah membedakan PERGERAKAN di sepanjang kurva (movement along the curve) dengan PERGESERAN seluruh kurva ke kiri atau ke kanan (shift of the curve). Pergerakan di sepanjang satu kurva permintaan yang tetap HANYA disebabkan oleh satu faktor tunggal: perubahan harga barang itu sendiri (ceteris paribus). Sebaliknya, apabila faktor SELAIN harga barang itu sendiri yang berubah (seperti pendapatan konsumen, selera, jumlah penduduk, harga barang substitusi, atau harga barang komplementer), maka seluruh kurva permintaan BERGESER ke kanan (permintaan meningkat) atau ke kiri (permintaan menurun).

Sebagai contoh klasik: ketika harga biji kopi melonjak, di pasar KOPI terjadi pergerakan titik naik ke kiri-atas di sepanjang kurva permintaan kopi. Namun, dampaknya terhadap pasar TEH (barang substitusi yang harganya tidak naik) adalah konsumen beralih membeli teh sehingga kurva permintaan TEH bergeser seluruhnya ke KANAN! Sebaliknya, untuk GULA/KRIMER KOPI (barang komplementer), kurva permintaannya bergeser ke KIRI. Pada sisi penawaran (produsen), kemajuan teknologi mesin dan penurunan biaya bahan baku menggeser kurva penawaran ke kanan-bawah.

Secara matematis, keseimbangan pasar tercapai saat Qd = Qs (atau Pd = Ps). Ketika pemerintah mengenakan pajak spesifik sebesar t rupiah per unit kepada produsen, biaya jual naik sehingga kurva penawaran bergeser ke kiri-atas menjadi Ps' = Ps + t (atau apabila dinyatakan dalam Q terhadap P, substitusikan P menjadi (P - t) pada persamaan Qs awal: Qs' = f(P - t)). Sebaliknya, pemberian subsidi s per unit menurunkan harga penawaran menjadi Ps' = Ps - s (atau Qs' = f(P + s)).$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.709$q$, $q$2026-12-08 23:34:05.709$q$),
(209, $q$061e20ce-9e59-44e0-8be2-7d4c6ca1e51b$q$, 49, $q$IMAGE$q$, NULL, $q$/diagrams/ekonomi-kurva-pasar.svg$q$, $q$Perbandingan pergerakan sepanjang kurva akibat harga sendiri vs pergeseran kurva dan titik ekuilibrium baru$q$, 2, $q$2026-12-08 23:34:05.709$q$, $q$2026-12-08 23:34:05.709$q$),
(210, $q$79579dfd-5cfa-4d63-b3d5-c2c94da88f87$q$, 49, $q$VIDEO$q$, NULL, $q$https://www.youtube.com/embed/3ez10ADR_gM$q$, $q$Penjelasan hukum permintaan, hukum penawaran, dan pembentukan harga keseimbangan pasar$q$, 3, $q$2026-12-08 23:34:05.709$q$, $q$2026-12-08 23:34:05.709$q$),
(211, $q$82a3c616-836c-4b41-923b-3ab1f7a84489$q$, 49, $q$CODE$q$, $q$1. Pemicu Pergeseran Kurva Permintaan (D) ke KANAN:
   - Pendapatan naik (untuk barang normal; untuk barang inferior justru geser ke kiri!)
   - Harga barang SUBSTITUSI naik   |   Harga barang KOMPLEMENTER turun
   - Ekspektasi harga masa depan akan naik / jumlah penduduk bertambah

2. Pemicu Pergeseran Kurva Penawaran (S) ke KANAN:
   - Biaya produksi/input turun, teknologi makin efisien, subsidi pemerintah, jumlah produsen naik

3. Rumus Keseimbangan Setelah Pajak (t/unit) & Subsidi (s/unit):
   - Jika fungsi berbentuk P = a + bQ :  P_s(pajak) = a + bQ + t   |  P_s(subsidi) = a + bQ - s
   - Jika fungsi berbentuk Q = c + dP :  Q_s(pajak) = c + d(P - t) |  Q_s(subsidi) = c + d(P + s)$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 4, $q$2026-12-08 23:34:05.709$q$, $q$2026-12-08 23:34:05.709$q$),
(212, $q$f4453d5c-2868-41f8-adb8-7846112ad42b$q$, 49, $q$CALLOUT$q$, $q$Hati-hati tanda +/- saat memasukkan pajak pada fungsi berbentuk Qs = -20 + 2P! Banyak siswa keliru menulis Qs' = -20 + 2P + 4 (itu menambah jumlah barang penawaran!). Pajak membuat penawaran berkurang pada tingkat harga yang sama, jadi wajib ganti P dengan (P - t): Qs' = -20 + 2(P - 4) = -28 + 2P.$q$, NULL, $q$PERINGATAN$q$, 5, $q$2026-12-08 23:34:05.709$q$, $q$2026-12-08 23:34:05.709$q$),
(213, $q$03a6c189-998e-41a7-a5c1-78dd5efdc116$q$, 49, $q$TEXT$q$, $q$Soal:
Di pasar komoditas lokal, fungsi permintaan suatu barang dinyatakan oleh Qd = 60 - 2P dan fungsi penawarannya Qs = -20 + 2P (P dalam ribuan rupiah, Q dalam unit). Apabila pemerintah menetapkan pajak penjualan sebesar Rp4.000 per unit (t = 4), maka titik keseimbangan pasar setelah pajak (Q', P') adalah...
A. (16 unit, Rp22.000)
B. (18 unit, Rp21.000)
C. (20 unit, Rp24.000)
D. (22 unit, Rp16.000)
E. (24 unit, Rp18.000)

Pembahasan:
1. Bentuk fungsi penawaran baru setelah pajak t = 4 dengan mengganti P menjadi (P - 4) pada Qs:
   Qs' = -20 + 2(P - 4) = -20 + 2P - 8 = -28 + 2P.
2. Samakan fungsi permintaan tetap Qd dengan fungsi penawaran baru Qs':
   60 - 2P = -28 + 2P -> 88 = 4P -> P' = 22 (Rp22.000).
3. Substitusikan P' = 22 ke dalam Qd untuk memperoleh kuantitas keseimbangan baru:
   Q' = 60 - 2(22) = 60 - 44 = 16 unit.
4. Jadi keseimbangan pasar setelah pajak adalah (16 unit, Rp22.000).
Jawaban: A$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 6, $q$2026-12-08 23:34:05.709$q$, $q$2026-12-08 23:34:05.709$q$),
(214, $q$062fd27e-e3d3-4ec7-be5a-abee8cc8b2c4$q$, 50, $q$TEXT$q$, $q$Elastisitas harga permintaan (Ed) mengukur seberapa peka persentase perubahan jumlah barang yang diminta terhadap persentase perubahan harganya: Ed = |(% Delta Q) / (% Delta P)| = |(Delta Q / Delta P) * (P1 / Q1)| (atau menggunakan turunan pertama |Q'(P)| * (P / Q) jika diketahui fungsi kontinu pada satu titik). Barang kebutuhan pokok tanpa substitusi dekat (seperti beras atau garam) bersifat INELASTIS (Ed < 1): kenaikan harga hanya sedikit mengurangi pembelian. Sebaliknya, barang mewah atau barang yang memiliki banyak produk pengganti bersifat ELASTIS (Ed > 1).

Pemahaman elastisitas menentukan strategi penerimaan total penjual (Total Revenue, TR = P * Q)! Pada barang berpermintaan ELASTIS (Ed > 1), persentase lonjakan pembeli lebih besar daripada persentase diskon harga, sehingga strategi MENURUNKAN harga (diskon) justru MENAIKKAN penerimaan total TR. Sebaliknya, pada barang INELASTIS (Ed < 1), menaikkan harga justru menaikkan TR.

Selain elastisitas harga sendiri, perhatikan tanda positif/negatif pada Elastisitas Silang (Ec = % Delta Qx / % Delta Py) dan Elastisitas Pendapatan (Ey = % Delta Q / % Delta Y) yang TIDAK dimutlakkan! Ec > 0 (positif) membuktikan X dan Y adalah barang SUBSTITUSI, sedangkan Ec < 0 (negatif) membuktikan X dan Y adalah barang KOMPLEMENTER. Pada struktur pasar, ingat bahwa laba maksimum di SEMUA jenis pasar (baik pasar persaingan sempurna dengan P = MR, monopoli, maupun monopolistik) selalu tercapai pada syarat universal MR = MC (Marginal Revenue sama dengan Marginal Cost).$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.738$q$, $q$2026-12-08 23:34:05.738$q$),
(215, $q$e713fa3f-0ab7-4206-ba91-cee2fb956bdf$q$, 50, $q$CODE$q$, $q$1. Klasifikasi Elastisitas Harga (Nilai Mutlak |Ed|):
   - |Ed| > 1  : ELASTIS (Barang mewah/banyak substitusi -> Turunkan P agar TR naik!)
   - |Ed| < 1  : INELASTIS (Kebutuhan pokok -> Naikkan P maka TR naik)
   - |Ed| = 1  : UNITER (TR sudah maksimum) | |Ed| = 0 : Inelastis Sempurna | |Ed| = inf : Elastis Sempurna
   - Rumus Titik Fungsi Qd(P): |Ed| = |dQ/dP| * (P / Q)

2. Elastisitas Silang (Ec) & Pendapatan (Ey) [TANDA + / - SANGAT PENTING!]:
   - Ec > 0 : Barang Substitusi      |   Ec < 0 : Barang Komplementer
   - Ey < 0 : Barang Inferior        |   0 < Ey < 1 : Barang Normal Pokok | Ey > 1 : Barang Mewah

3. Ciri Struktur Pasar & Laba Maksimum (Syarat Laba Maksimum Universal: MR = MC):
   - Persaingan Sempurna : Barang homogen, price taker, kurva permintaan perusahaan datar (P = AR = MR)
   - Monopoli            : 1 penjual, tanpa substitusi dekat, hambatan masuk tinggi, price maker (P > MR)
   - Persaingan Monopolistik: Banyak penjual, diferensiasi produk/merek (sabun, kafe), mudah keluar-masuk$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:05.738$q$, $q$2026-12-08 23:34:05.738$q$),
(216, $q$0ad167dc-b731-4b09-8c30-5c8648dac11d$q$, 50, $q$CALLOUT$q$, $q$Saat menghitung Ed dari dua titik (P1, Q1) ke (P2, Q2), gunakan P1 dan Q1 (harga dan kuantitas AWAL sebelum berubah) sebagai pengali (P1 / Q1)! Jangan tertukar memakai P2 dan Q2 karena nilainya akan meleset jauh.$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:05.738$q$, $q$2026-12-08 23:34:05.738$q$),
(217, $q$17d70b92-9729-4f30-81f7-ee1d2d1af68e$q$, 50, $q$TEXT$q$, $q$Soal:
Sebuah gerai minuman teh susu mencatat bahwa ketika harga per gelas Rp10.000, penjualan rata-rata mencapai 200 gelas per hari. Ketika manajemen menaikkan harga menjadi Rp12.000 per gelas, penjualan turun menjadi 140 gelas per hari. Berapakah koefisien elastisitas harga permintaannya dan strategi apa yang tepat untuk meningkatkan penerimaan total (TR)?
A. Ed = 0,67 (inelastis); manajemen sebaiknya terus menaikkan harga jual.
B. Ed = 1,00 (uniter); perubahan harga tidak memengaruhi penerimaan total.
C. Ed = 1,50 (elastis); manajemen tidak disarankan menaikkan harga karena TR justru turun dari Rp2.000.000 menjadi Rp1.680.000.
D. Ed = 1,50 (elastis); menaikkan harga ke Rp12.000 terbukti meningkatkan penerimaan total harian.
E. Ed = 2,14 (elastis); permintaan minuman tersebut termasuk barang kebutuhan pokok.

Pembahasan:
1. Identifikasi data awal dan perubahan: P1 = 10.000, Q1 = 200; P2 = 12.000, Q2 = 140. Maka Delta P = +2.000 dan Delta Q = -60.
2. Hitung koefisien elastisitas: |Ed| = |Delta Q / Delta P| * (P1 / Q1) = |-60 / 2.000| * (10.000 / 200) = (60 / 2.000) * 50 = 3.000 / 2.000 = 1,50 (> 1, bersifat ELASTIS).
3. Cek dampak nyata pada TR: TR_awal = 10.000 * 200 = Rp2.000.000, sedangkan TR_baru = 12.000 * 140 = Rp1.680.000 (turun!). Sesuai teori permintaan elastis, kenaikan harga memangkas TR.
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:05.738$q$, $q$2026-12-08 23:34:05.738$q$),
(218, $q$4794cc9b-6398-4328-ac83-bd5d5f620230$q$, 51, $q$TEXT$q$, $q$Dalam ekonomi makro, Produk Domestik Bruto (PDB / GDP) mengukur nilai barang dan jasa akhir yang dihasilkan di DALAM batas wilayah suatu negara (baik oleh warga negara sendiri maupun perusahaan asing di dalam negeri), sedangkan Produk Nasional Bruto (PNB / GNP) mengukur produksi oleh faktor produksi milik WARGA NEGARA tersebut (di dalam negeri maupun di luar negeri). Oleh sebab itu, pada negara berkembang di mana investasi perusahaan asing di dalam negeri lebih besar daripada pendapatan warga negaranya di luar negeri, nilai PDB lebih besar daripada PNB (Pendapatan Neto Luar Negeri bernilai negatif). Pendapatan nasional sendiri dapat dihitung lewat tiga pendekatan: Pengeluaran (Y = C + I + G + (X - M)), Pendapatan (Y = r + w + i + p), dan Produksi (penjumlahan nilai tambah/value added untuk mencegah penghitungan ganda).

Ketika perekonomian menghadapi guncangan siklus bisnis seperti INFLASI TINGGI (kenaikan harga umum terus-menerus) atau RESESI/PENGANGGURAN, terdapat dua otoritas berbeda yang mengambil tindakan dengan instrumen yang TIDAK BOLEH TERTUKAR! Kebijakan MONETER dijalankan oleh BANK SENTRAL (Bank Indonesia) untuk mengatur jumlah uang beredar (JUB) melalui empat instrumen: suku bunga acuan (diskonto/BI-Rate), Operasi Pasar Terbuka (jual-beli SBN/SBI), Giro Wajib Minimum (cadangan kas wajib bank umum), dan imbauan kredit.

Sementara itu, Kebijakan FISKAL dijalankan oleh PEMERINTAH (Kementerian Keuangan bersama DPR lewat APBN) melalui dua instrumen saja: Tarif Pajak (T) dan Belanja/Pengeluaran Pemerintah (G). Untuk meredam INFLASI tinggi, diterapkan kebijakan KONTRAKTIF/KETAT: Bank Sentral menaikkan suku bunga, menaikkan GWM, dan MENJUAL surat berharga agar uang tersedot kembali ke bank sentral; sedangkan Pemerintah menaikkan pajak dan mengurangi belanja negara.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.771$q$, $q$2026-12-08 23:34:05.771$q$),
(219, $q$d9021f66-e29f-4cf5-9eff-224215e1c5fe$q$, 51, $q$CODE$q$, $q$1. Urutan Konsep Pendapatan Nasional:
   - PDB (GDP) + Pendapatan Neto Luar Negeri (WNI di LN - WNA di DN) = PNB (GNP)
   - PNB - Penyusutan (Depresiasi)                                   = PNN (NNP)
   - PNN - Pajak Tidak Langsung + Subsidi                            = PN  (NNI)
   - Pendekatan Pengeluaran : Y = C + I + G + (X - M)

2. Matriks Instrumen Kebijakan Makroekonomi (Wajib Hafal Arahnya!):
   Tujuan Situasi            | MONETER (Bank Sentral / BI)          | FISKAL (Pemerintah / APBN)
   --------------------------+--------------------------------------+-------------------------------
   Atasi INFLASI (Kontraktif)| Naikkan BI-Rate, Naikkan GWM,        | Naikkan Pajak (T naik),
   [Kurangi uang beredar]    | JUAL Surat Berharga (OPT Jual)       | Kurangi Belanja Negara (G turun)
   --------------------------+--------------------------------------+-------------------------------
   Atasi RESESI (Ekspansif)  | Turunkan BI-Rate, Turunkan GWM,      | Turunkan Pajak (T turun),
   [Tambah uang beredar]     | BELI Surat Berharga (OPT Beli)       | Tambah Belanja Negara (G naik)$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:05.771$q$, $q$2026-12-08 23:34:05.771$q$),
(220, $q$e43958f8-2893-4735-a5e4-b825fd953886$q$, 51, $q$CALLOUT$q$, $q$Jangan terbalik pada Operasi Pasar Terbuka (OPT)! Bayangkan diri Anda adalah Bank Sentral: jika ingin MENGURANGI uang tunai di tangan masyarakat saat inflasi, Bank Sentral harus MENJUAL kertas surat berharga ke pasar sehingga uang masyarakat masuk terserap ke brankas Bank Sentral!$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:05.771$q$, $q$2026-12-08 23:34:05.771$q$),
(221, $q$66bf9707-7292-4c53-9d00-4617c336c242$q$, 51, $q$TEXT$q$, $q$Soal:
Apabila perekonomian nasional mengalami lonjakan inflasi tarikan permintaan (demand-pull inflation) akibat jumlah uang beredar yang terlalu berlebih di masyarakat, kombinasi kebijakan moneter dan kebijakan fiskal yang paling tepat untuk menstabilkan harga adalah...
A. Bank Sentral membeli Surat Berharga Negara di pasar terbuka dan Pemerintah menurunkan pajak pertambahan nilai.
B. Bank Sentral menaikkan Giro Wajib Minimum perbankan dan Pemerintah menahan/mengurangi belanja non-prioritas APBN.
C. Bank Sentral menurunkan suku bunga acuan dan Pemerintah menaikkan belanja infrastruktur secara agresif.
D. Bank Sentral menaikkan tarif pajak penghasilan badan dan Pemerintah menjual obligasi ritel.
E. Bank Sentral menurunkan cadangan kas minimum bank umum dan Pemerintah menambah subsidi konsumsi.

Pembahasan:
1. Untuk mengatasi inflasi akibat kelebihan uang beredar, dibutuhkan kebijakan moneter KONTRAKTIF dan kebijakan fiskal KONTRAKTIF.
2. Cek kesesuaian wewenang lembaga terlebih dahulu: Opsi D langsung gugur karena pajak adalah wewenang Pemerintah (fiskal), bukan Bank Sentral!
3. Evaluasi arah instrumen: A, C, dan E semuanya adalah kebijakan ekspansif yang justru menambah jumlah uang beredar dan memperparah inflasi.
4. Pada Opsi B, Bank Sentral menaikkan Giro Wajib Minimum (mengunci likuiditas bank sehingga penyaluran uang turun = moneter kontraktif) dan Pemerintah mengurangi belanja APBN (fiskal kontraktif). Wewenang dan arahnya sama-sama tepat.
Jawaban: B$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:05.771$q$, $q$2026-12-08 23:34:05.771$q$),
(222, $q$15d2f992-c327-472f-866c-331de1fd200e$q$, 52, $q$TEXT$q$, $q$Seluruh pencatatan siklus akuntansi berdiri di atas keseimbangan Persamaan Dasar Akuntansi: Harta (Aset) = Utang (Liabilitas) + Modal (Ekuitas). Ketika diperluas dengan akun operasional selama satu periode berjalan, persamaannya menjadi: Harta + Beban + Prive = Utang + Modal + Pendapatan. Pemisahan tiga akun di ruas kiri dan tiga akun di ruas kanan ini adalah kunci paling ampuh menghafal saldo normal Debit-Kredit tanpa pernah keliru!

Tiga kelompok akun di ruas kiri (Harta, Beban, Prive/dividen) memiliki saldo normal DEBIT: artinya ketika bertambah dicatat di Debit dan ketika berkurang dicatat di Kredit. Sebaliknya, tiga kelompok akun di ruas kanan (Utang, Modal, Pendapatan) memiliki saldo normal KREDIT: ketika bertambah dicatat di Kredit dan ketika berkurang dicatat di Debit (jembatan hafalan klasik: Harta-Utang-Modal-Pendapatan-Beban -> hanya Harta, Beban, Prive yang bertambah di Debit).

Topik paling bernilai tinggi di soal Akuntansi seleksi PTN adalah Jurnal Penyesuaian (Adjusting Entries) pada akhir periode (31 Desember), khususnya untuk Perlengkapan dan Beban Dibayar di Muka (seperti Sewa atau Asuransi Dibayar di Muka). Untuk Perlengkapan yang dicatat sebagai harta, nilai rupiah yang ditulis di jurnal penyesuaian (Debit Beban Perlengkapan, Kredit Perlengkapan) adalah nilai yang SUDAH TERPAKAI (Saldo Awal dikurangi Sisa Fisik Akhir). Demikian pula, jika pembayaran sewa 1 tahun pada awal transaksi dicatat sebagai Harta ("Sewa Dibayar di Muka"), maka pada 31 Desember nilai yang disesuaikan adalah porsi bulan yang SUDAH TERLEWATI/TERPAKAI; namun jika pada awal transaksi dicatat sebagai Beban ("Beban Sewa"), nilai yang disesuaikan adalah porsi bulan yang BELUM TERPAKAI!$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.808$q$, $q$2026-12-08 23:34:05.808$q$),
(223, $q$03580be8-6161-4918-be71-eac4b5662ee4$q$, 52, $q$CODE$q$, $q$1. Aturan Saldo Normal Debit - Kredit:
   - Harta (Aset), Beban, Prive  : Bertambah -> DEBIT  |  Berkurang -> KREDIT
   - Utang, Modal, Pendapatan    : Bertambah -> KREDIT |  Berkurang -> DEBIT

2. Rumus Emas Jurnal Penyesuaian 31 Desember:
   a) Pemakaian Perlengkapan (Nominal = Saldo Neraca Saldo - Sisa Akhir):
      (D) Beban Perlengkapan     xxx
          (K) Perlengkapan           xxx

   b) Beban Dibayar di Muka (Contoh: Sewa 1 Tahun dibayar 1 Sept):
      - Jika Awal Dicatat HARTA ("Sewa Dibayar di Muka") ==> Hitung yang SUDAH TERPAKAI (Sept-Des = 4 bln):
        (D) Beban Sewa               xxx
            (K) Sewa Dibayar di Muka     xxx
      - Jika Awal Dicatat BEBAN ("Beban Sewa")           ==> Hitung yang BELUM TERPAKAI (Jan-Agu = 8 bln):
        (D) Sewa Dibayar di Muka     xxx
            (K) Beban Sewa               xxx$q$, NULL, $q$Ringkasan Rumus & Pola$q$, 2, $q$2026-12-08 23:34:05.808$q$, $q$2026-12-08 23:34:05.808$q$),
(224, $q$81dcd85c-7192-4beb-a8e1-6d710ad516ae$q$, 52, $q$CALLOUT$q$, $q$Trik kilat 5 detik agar tidak pernah tertukar pendekatan Neraca (Harta) vs pendekatan Laba-Rugi (Beban) pada jurnal penyesuaian: lihat nama akun yang tertulis di Neraca Saldo soal! Akun itulah yang harus DIKURANGI (ditaruh di posisi lawan), dan jika awalnya Harta maka angkanya yang SUDAH habis terpakai.$q$, NULL, $q$TIP$q$, 3, $q$2026-12-08 23:34:05.808$q$, $q$2026-12-08 23:34:05.808$q$),
(225, $q$7d086665-380e-49d5-b098-1b7e03ae657f$q$, 52, $q$TEXT$q$, $q$Soal:
Dalam Neraca Saldo per 31 Desember 2026 milik Biro Desain Kreativa tercatat akun Sewa Dibayar di Muka sebesar Rp24.000.000. Data penyesuaian akhir tahun menyebutkan bahwa sewa studio tersebut dibayar pada tanggal 1 September 2026 untuk masa kontrak 1 tahun (12 bulan). Jurnal penyesuaian yang tepat pada tanggal 31 Desember 2026 adalah...
A. (D) Beban Sewa Rp8.000.000 ; (K) Sewa Dibayar di Muka Rp8.000.000
B. (D) Beban Sewa Rp16.000.000 ; (K) Sewa Dibayar di Muka Rp16.000.000
C. (D) Sewa Dibayar di Muka Rp8.000.000 ; (K) Beban Sewa Rp8.000.000
D. (D) Sewa Dibayar di Muka Rp16.000.000 ; (K) Beban Sewa Rp16.000.000
E. (D) Beban Sewa Rp6.000.000 ; (K) Kas Rp6.000.000

Pembahasan:
1. Perhatikan nama akun di Neraca Saldo: "Sewa Dibayar di Muka" -> berarti perusahaan menggunakan pendekatan HARTA (Neraca).
2. Pada pendekatan Harta, kita harus mengurangi akun Sewa Dibayar di Muka (karena Harta berkurang di KREDIT) dan mengakui Beban Sewa (bertambah di DEBIT) sebesar porsi waktu yang SUDAH TERPAKAI.
3. Hitung durasi terpakai dari 1 September 2026 sampai dengan 31 Desember 2026: September, Oktober, November, Desember = tepat 4 bulan (jangan hitung dari Oktober!).
4. Nominal terpakai: (4 / 12) * Rp24.000.000 = Rp8.000.000.
5. Jurnal penyesuaian: (D) Beban Sewa Rp8.000.000 dan (K) Sewa Dibayar di Muka Rp8.000.000.
Jawaban: A$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:05.808$q$, $q$2026-12-08 23:34:05.808$q$),
(226, $q$d7d5ce3c-e5cb-4d82-9dba-49232656cd94$q$, 53, $q$TEXT$q$, $q$Dalam pemrograman kompetitif OSN Informatika, Anda tidak perlu menebak apakah algoritma akan mengalami Time Limit Exceeded (TLE): cukup baca batasan nilai N pada deskripsi soal! Server juri modern (seperti TLX TOKI) mampu mengeksekusi sekitar 10^8 operasi dasar C++ per 1 detik. Artinya, apabila batas soal adalah N <= 2.000, algoritma kuadratik O(N^2) masih lolos (4 * 10^6 operasi). Namun apabila N <= 200.000, algoritma O(N^2) melakukan 4 * 10^10 operasi (~400 detik -> TLE!), sehingga Anda WAJIB merancang algoritma berorde O(N log N) atau O(N).

Jangan terburu-buru menyimpulkan bahwa setiap dua perulangan bersarang (nested for-loop) selalu berkompleksitas O(N^2)! Perhatikan ukuran lompatan variabel dalamnya: perulangan berbentuk `for (int i = 1; i <= N; i++) for (int j = i; j <= N; j += i)` (pola saringan faktor/kelipatan seperti Sieve of Eratosthenes) hanya mengeksekusi N/1 + N/2 + N/3 + ... + N/N = N * H_N operasi. Berdasarkan sifat deret harmonik, jumlah tersebut bernilai O(N log N), bukan O(N^2)!

Teknik optimasi O(N^2) menjadi O(N) paling fundamental adalah Prefix Sum (jumlahan awalan). Dengan menyimpan `pref[i] = pref[i - 1] + a[i]` dalam waktu pra-komputasi O(N) menggunakan indeks berbasis-1 dan tipe data `long long` 64-bit, sembarang query jumlah elemen dari indeks L hingga R dapat dijawab seketika dalam waktu O(1) lewat satu pengurangan `pref[R] - pref[L - 1]`.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.857$q$, $q$2026-12-08 23:34:05.857$q$),
(227, $q$8e29b6f4-ab1f-4f5b-8691-ca610e675221$q$, 53, $q$VIDEO$q$, NULL, $q$https://www.youtube.com/embed/rL8X2mlNHPM$q$, $q$Ilustrasi efisiensi algoritma dan dampak pertumbuhan kompleksitas seiring membesarnya ukuran masukan N$q$, 2, $q$2026-12-08 23:34:05.857$q$, $q$2026-12-08 23:34:05.857$q$),
(228, $q$b35e64a0-eede-48c2-8fe9-85a9fd27c187$q$, 53, $q$CODE$q$, $q$// Panduan Batas N terhadap Kompleksitas Maksimum (Time Limit 1 Detik ~ 10^8 ops):
// N <= 10        -> O(N!)         |  N <= 20        -> O(2^N)
// N <= 500       -> O(N^3)        |  N <= 5.000     -> O(N^2)
// N <= 200.000   -> O(N log N)    |  N <= 5.000.000 -> O(N)

#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    vector<long long> pref(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        pref[i] = pref[i - 1] + x; // Pra-komputasi O(N)
    }
    while (q--) {
        int l, r;
        cin >> l >> r;
        cout << pref[r] - pref[l - 1] << '\n'; // Setiap query O(1)
    }
    return 0;
}$q$, NULL, $q$Implementasi C++17: Prefix Sum & Panduan Batas N$q$, 3, $q$2026-12-08 23:34:05.857$q$, $q$2026-12-08 23:34:05.857$q$),
(229, $q$ceaa83ba-3ee2-4eb1-8f26-450c99daa753$q$, 53, $q$CALLOUT$q$, $q$Selalu gunakan tipe data `long long` (64-bit, mampu menampung hingga ~9 * 10^18) saat menyimpan Prefix Sum! Jika N = 200.000 dan setiap elemen bernilai 10^9, jumlah totalnya mencapai 2 * 10^14 yang pasti mengalami integer overflow apabila disimpan dalam `int` 32-bit (batas ~2,1 * 10^9).$q$, NULL, $q$PERINGATAN$q$, 4, $q$2026-12-08 23:34:05.857$q$, $q$2026-12-08 23:34:05.857$q$),
(230, $q$ed4ae7f0-7653-40dc-abcf-eb447f1b35ed$q$, 53, $q$TEXT$q$, $q$Soal:
Perhatikan potongan fungsi C++ berikut ( tipe soal analisis algoritmika OSN-K ):
```cpp
long long hitung(int n) {
    long long cnt = 0;
    for (int i = 1; i <= n; i *= 2) {
        for (int j = 1; j <= i; j++) {
            cnt++;
        }
    }
    return cnt;
}
```
Kompleksitas waktu asimtotik dari pemanggilan `hitung(n)` terhadap masukan `n` positif adalah...
A. O(log n)
B. O(n)
C. O(n log n)
D. O(n^2)
E. O(2^n)

Pembahasan:
1. Jangan terjebak menjawab O(n log n) hanya karena melihat `i *= 2` di luar dan loop `j` di dalam! Perhatikan batas loop dalam adalah `j <= i` (BUKAN `j <= n`).
2. Lacak jumlah penambahan `cnt++` pada setiap iterasi nilai `i`: saat i = 1 dieksekusi 1 kali; saat i = 2 dieksekusi 2 kali; saat i = 4 dieksekusi 4 kali; ... hingga pangkat dua terbesar 2^k <= n.
3. Jumlah seluruh operasi membentuk deret geometri: 1 + 2 + 4 + 8 + ... + 2^k = 2^(k + 1) - 1.
4. Karena 2^k <= n, maka 2^(k + 1) - 1 < 2n. Pertumbuhan total operasinya linear sebanding dengan 2n, sehingga kompleksitas waktu eksaknya adalah O(n)!
Jawaban: B$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 5, $q$2026-12-08 23:34:05.857$q$, $q$2026-12-08 23:34:05.857$q$),
(231, $q$01f65494-8d20-40d0-989a-c9948b4373c7$q$, 54, $q$TEXT$q$, $q$Binary Search tidak hanya berfungsi mencari keberadaan sebuah angka di dalam array terurut! Paradigma yang jauh lebih sakti dan muncul hampir setiap tahun di OSN-K maupun OSN-P adalah Binary Search on the Answer (pencarian biner pada ruang kandidat jawaban). Teknik ini dapat digunakan setiap kali soal menanyakan nilai ekstrem ("Berapakah kapasitas MINIMUM agar..." atau "Berapakah batas MAKSIMUM agar...") DAN fungsi uji kelayakan `bisa(X)` bersifat MONOTONIK!

Fungsi predikat `bisa(X)` dikatakan monotonik apabila ruang nilai X terbelah rapi menjadi dua zona tanpa selang-seling: misalnya berbentuk `[Salah, Salah, Salah, Benar, Benar, Benar]` (ketika kita mencari nilai X terkecil yang valid) atau `[Benar, Benar, Benar, Salah, Salah, Salah]` (ketika kita mencari nilai X terbesar yang valid). Begitu Anda mampu menulis fungsi pemeriksa greedy `bisa(X)` dalam waktu O(N), melakukan Binary Search pada rentang jawaban `[lo, hi]` hingga `10^12` sekalipun hanya membutuhkan `log2(10^12) ~ 40` pemanggilan fungsi, menghasilkan kompleksitas total super cepat O(N log(Jawaban_Maks)).

Dua detail implementasi C++ yang wajib dijaga agar bebas bug infinite loop dan overflow: selalu hitung titik tengah menggunakan `long long mid = lo + (hi - lo) / 2;` (menghindari overflow `lo + hi`), dan simpan kandidat jawaban valid terakhir ke variabel terpisah `ans = mid;` setiap kali `bisa(mid)` bernilai `true` lalu geser batas `lo = mid + 1` atau `hi = mid - 1` secara tegas.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.885$q$, $q$2026-12-08 23:34:05.885$q$),
(232, $q$41e137a5-fca3-4d08-b960-5bb5b4084bdc$q$, 54, $q$IMAGE$q$, NULL, $q$/diagrams/osn-binary-search.svg$q$, $q$Pemisahan zona monotonik Benar-Salah pada ruang pencarian Binary Search on the Answer$q$, 2, $q$2026-12-08 23:34:05.885$q$, $q$2026-12-08 23:34:05.885$q$),
(233, $q$05dfda66-2066-47b2-8633-9aa1ac3b00b9$q$, 54, $q$CODE$q$, $q$#include <bits/stdc++.h>
using namespace std;

// Contoh: Mencari ketinggian potong H MAKSIMUM agar total kayu terpotong >= M
bool bisa(long long H, const vector<long long>& pohon, long long M) {
    long long terkumpul = 0;
    for (long long tinggi : pohon) {
        if (tinggi > H) {
            terkumpul += (tinggi - H);
            if (terkumpul >= M) return true; // Cegah overflow & percepat
        }
    }
    return terkumpul >= M;
}

long long cariTinggiMaksimum(const vector<long long>& pohon, long long M) {
    long long lo = 0;
    long long hi = *max_element(pohon.begin(), pohon.end());
    long long ans = 0;

    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (bisa(mid, pohon, M)) {
            ans = mid;      // mid valid, simpan lalu coba cari yang LEBIH TINGGI
            lo = mid + 1;
        } else {
            hi = mid - 1;   // mid terlalu tinggi (kayu kurang), turunkan batas atas
        }
    }
    return ans;
}$q$, NULL, $q$Implementasi C++17: Template Bebas Infinite-Loop Binary Search on Answer$q$, 3, $q$2026-12-08 23:34:05.885$q$, $q$2026-12-08 23:34:05.885$q$),
(234, $q$781fefb0-03ef-42e6-a55a-a3a9a0ae3680$q$, 54, $q$CALLOUT$q$, $q$Kalimat sinyal terkuat soal Binary Search on the Answer di OSN adalah frasa minimax: "Minimalkan nilai maksimum dari..." (misalnya bagi array menjadi K sub-segmen sehingga jumlah segmen terbesarnya sekecil mungkin) atau "Maksimalkan jarak minimum antar objek"!$q$, NULL, $q$TIP$q$, 4, $q$2026-12-08 23:34:05.885$q$, $q$2026-12-08 23:34:05.885$q$),
(235, $q$cf00cdb7-86ce-4f8a-b39f-04b6fdf8a704$q$, 54, $q$TEXT$q$, $q$Soal:
Terdapat 4 batang pohon dengan tinggi berturut-turut `[20, 15, 10, 17]` meter. Sebuah gergaji otomatis disetel pada ketinggian bulat `H` meter dari tanah sehingga setiap pohon yang lebih tinggi dari `H` akan terpotong bagian atasnya sepanjang `(tinggi - H)` meter, sedangkan pohon yang tingginya `<= H` tidak terpotong. Berapakah nilai bulat `H` MAKSIMUM agar total panjang potongan kayu yang diperoleh paling sedikit `M = 7` meter?
A. 13 meter
B. 14 meter
C. 15 meter
D. 16 meter
E. 17 meter

Pembahasan:
1. Periksa sifat monotonik fungsi `kayu(H)`: semakin tinggi gergaji `H` dinaikkan, total kayu yang terpotong semakin berkurang atau tetap (`[Benar, Benar, ..., Salah, Salah]`).
2. Uji kandidat ketinggian `H = 15`:
   Potongan = max(0, 20 - 15) + max(0, 15 - 15) + max(0, 10 - 15) + max(0, 17 - 15) = 5 + 0 + 0 + 2 = 7 meter. Karena 7 >= 7, maka `H = 15` VALID (`ans = 15`, coba naikkan `lo = 16`).
3. Uji ketinggian `H = 16`:
   Potongan = (20 - 16) + 0 + 0 + (17 - 16) = 4 + 1 = 5 meter. Karena 5 < 7, maka `H = 16` GAGAL (begitu pula semua `H > 16`).
4. Batas ketinggian bulat maksimum yang memenuhi syarat adalah 15 meter.
Jawaban: C$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 5, $q$2026-12-08 23:34:05.885$q$, $q$2026-12-08 23:34:05.885$q$),
(236, $q$31c5963e-95c5-44b3-be6c-6fc2859cee3f$q$, 55, $q$TEXT$q$, $q$Graf G = (V, E) memodelkan jaringan kota-jalan, ketergantungan tugas, maupun transisi status permainan. Untuk graf jarang (sparse graph, misalnya V, E <= 200.000) yang standar di OSN, selalu gunakan representasi Adjacency List (`vector<vector<pair<int, int>>> adj(V + 1)`) yang hanya memakai memori O(V + E), BUKAN Adjacency Matrix `adj[V][V]` berukuran O(V^2) yang akan menyebabkan Memory Limit Exceeded (MLE).

Pemilihan algoritma lintasan terpendek dari satu titik sumber (Single-Source Shortest Path) bergantung penuh pada sifat bobot sisinya! Apabila seluruh sisi TIDAK BERBOBOT (atau seluruh bobotnya bernilai seragam 1, seperti langkah gerak kuda/labirin grid), gunakan Breadth-First Search (BFS) memakai antrean `std::queue` biasa yang berjalan dalam waktu linear O(V + E). Apabila bobot sisi hanya bernilai 0 atau 1, gunakan 0-1 BFS memakai `std::deque` (sisi berbobot 0 didorong ke `push_front`, sisi berbobot 1 ke `push_back`).

Apabila sisi memiliki bobot bilangan positif/non-negatif bervariasi (`w >= 0`), BFS biasa tidak lagi menjamin jarak minimum karena jumlah lompatan sedikit bisa saja memiliki bobot besar. Gunakan Algoritma Dijkstra memakai min-heap `priority_queue<pair<long long, int>, vector<...>, greater<...>>` yang memproses simpul berjarak sementara terkecil terlebih dahulu dalam waktu O((V + E) log V). Ingat batasan mutlaknya: Algoritma Dijkstra GAGAL apabila graf memiliki sisi berbobot NEGATIF (untuk bobot negatif gunakan Bellman-Ford O(V * E)).$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.937$q$, $q$2026-12-08 23:34:05.937$q$),
(237, $q$580033bf-8e05-44df-94c1-ab8f38be2edb$q$, 55, $q$CODE$q$, $q$#include <bits/stdc++.h>
using namespace std;

const long long INF = 1e18;

vector<long long> dijkstra(int n, int start, const vector<vector<pair<int, long long>>>& adj) {
    vector<long long> dist(n + 1, INF);
    using P = pair<long long, int>; // {jarak_saat_ini, simpul}
    priority_queue<P, vector<P>, greater<P>> pq;

    dist[start] = 0;
    pq.push({0, start});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue; // WAJIB: Abaikan entri usang di priority_queue!

        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}$q$, NULL, $q$Implementasi C++17: Algoritma Dijkstra dengan Min-Heap$q$, 2, $q$2026-12-08 23:34:05.937$q$, $q$2026-12-08 23:34:05.937$q$),
(238, $q$41cf396d-c4c8-40e8-8036-5d24078e0318$q$, 55, $q$CALLOUT$q$, $q$Baris penjaga `if (d > dist[u]) continue;` di dalam loop Dijkstra C++ BUKAN sekadar pemanis! Tanpa baris tersebut, simpul yang diperbarui berkali-kali di `priority_queue` dapat memicu relaksasi ulang secara eksponensial pada graf jahat penguji hingga menyebabkan TLE.$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:05.937$q$, $q$2026-12-08 23:34:05.937$q$),
(239, $q$f8eafe70-7e23-423a-9b2c-7e341f0a534e$q$, 55, $q$TEXT$q$, $q$Soal:
Diberikan graf berarah berbobot dengan 5 kota (simpul 1 sampai 5) dan daftar jalan searah `(asal -> tujuan : waktu_tempuh)` sebagai berikut:
`1 -> 2 (10)`, `1 -> 3 (3)`, `3 -> 2 (4)`, `3 -> 4 (8)`, `2 -> 4 (2)`, `2 -> 5 (7)`, `4 -> 5 (3)`.
Berapakah waktu tempuh minimum dari Kota 1 menuju Kota 5?
A. 11
B. 12
C. 14
D. 15
E. 17

Pembahasan:
1. Inisialisasi jarak dari Kota 1: `dist = [_, 0, INF, INF, INF, INF]`.
2. Proses simpul 1 (`d = 0`): perbarui `dist[2] = 10` dan `dist[3] = 3`.
3. Simpul belum dikunjungi dengan jarak terkecil adalah Kota 3 (`d = 3`):
   - Lewat `3 -> 2 (4)`: `3 + 4 = 7 < 10`, maka `dist[2]` membaik menjadi `7`!
   - Lewat `3 -> 4 (8)`: `3 + 8 = 11`, maka `dist[4] = 11`.
4. Simpul terkecil berikutnya adalah Kota 2 (`d = 7`):
   - Lewat `2 -> 4 (2)`: `7 + 2 = 9 < 11`, maka `dist[4]` membaik menjadi `9`!
   - Lewat `2 -> 5 (7)`: `7 + 7 = 14`, maka `dist[5] = 14`.
5. Simpul terkecil berikutnya adalah Kota 4 (`d = 9`):
   - Lewat `4 -> 5 (3)`: `9 + 3 = 12 < 14`, maka `dist[5]` membaik menjadi `12` (rute optimal: `1 -> 3 -> 2 -> 4 -> 5`).
Jawaban: B$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:05.937$q$, $q$2026-12-08 23:34:05.937$q$),
(240, $q$ae95c7b0-dcc0-40d9-8c3f-5dc2906440df$q$, 56, $q$TEXT$q$, $q$Dynamic Programming (DP) memecahkan persoalan optimasi atau pencacahan kombinatorik yang memiliki dua ciri khas: Overlapping Subproblems (submasalah yang sama ditanyakan berulang kali, tidak seperti rekursi naif eksponensial) dan Optimal Substructure (solusi optimal masalah besar dibangun langsung dari solusi optimal submasalah yang lebih kecil). Merancang solusi DP selalu mengikuti empat tahapan terstruktur: (1) definisikan arti STATE `dp[...]` secara presisi dalam kalimat, (2) tentukan BASE CASE (kondisi dasar terkecil), (3) rumuskan persamaan TRANSISI antar-state, dan (4) pastikan urutan iterasi mengevaluasi submasalah yang dibutuhkan terlebih dahulu.

Salah satu model DP paling terkenal di OSN adalah 0/1 Knapsack: diberikan N barang dengan berat `w[i]` dan nilai `v[i]`, setiap barang maksimal dipilih 1 kali agar total berat tidak melebihi kapasitas tas `W` dengan total nilai sebesar mungkin. Pada optimasi memori array 1 dimensi `dp[kapasitas]`, arah perulangan kapasitas menentukan segalanya! Untuk 0/1 Knapsack (tiap barang maksimal 1 kali), loop kapasitas WAJIB berjalan MUNDUR dari `W` turun ke `w[i]` agar kita membaca nilai `dp[c - w[i]]` dari iterasi barang sebelumnya. Sebaliknya, jika loop kapasitas dijalankan MAJU dari `w[i]` naik ke `W`, barang yang sama dapat diambil berulang kali sehingga algoritmanya berubah menjadi Unbounded Knapsack ( seperti masalah penukaran koin tak terbatas )!

Model klasik kedua adalah Grid Path DP: menghitung banyaknya cara atau biaya minimum berjalan dari sudut kiri-atas `(1, 1)` ke kanan-bawah `(R, C)` hanya dengan langkah ke Kanan atau ke Bawah melewati petak-petak yang tidak terhalang batu. Transisinya sangat bersih: setiap petak `(r, c)` yang aman hanya bisa dimasuki dari petak atasnya `(r - 1, c)` atau petak kirinya `(r, c - 1)`, sehingga `dp[r][c] = dp[r - 1][c] + dp[r][c - 1]`, sedangkan petak berbatu disetel `dp[r][c] = 0`.$q$, NULL, $q$Konsep Inti & Penjelasan$q$, 1, $q$2026-12-08 23:34:05.964$q$, $q$2026-12-08 23:34:05.964$q$),
(241, $q$4ead0e38-848d-42da-a55b-4e4b200d0b54$q$, 56, $q$CODE$q$, $q$#include <bits/stdc++.h>
using namespace std;

// 1. 0/1 Knapsack Hemat Memori O(N * W) Waktu, O(W) Memori
long long knapsack01(int N, int W, const vector<int>& weight, const vector<long long>& val) {
    vector<long long> dp(W + 1, 0);
    for (int i = 0; i < N; i++) {
        // WAJIB MUNDUR agar barang ke-i tidak terpakai dua kali!
        for (int c = W; c >= weight[i]; c--) {
            dp[c] = max(dp[c], dp[c - weight[i]] + val[i]);
        }
    }
    return dp[W];
}

// 2. Banyak Lintasan Grid R x C dengan Rintangan ('#' = batu, '.' = aman)
long long hitungLintasanGrid(const vector<string>& grid) {
    int R = grid.size(), C = grid[0].size();
    const long long MOD = 1e9 + 7;
    vector<vector<long long>> dp(R, vector<long long>(C, 0));
    if (grid[0][0] == '.') dp[0][0] = 1;
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (grid[r][c] == '#') { dp[r][c] = 0; continue; }
            if (r > 0) dp[r][c] = (dp[r][c] + dp[r - 1][c]) % MOD;
            if (c > 0) dp[r][c] = (dp[r][c] + dp[r][c - 1]) % MOD;
        }
    }
    return dp[R - 1][C - 1];
}$q$, NULL, $q$Implementasi C++17: 0/1 Knapsack 1D & Grid Path DP$q$, 2, $q$2026-12-08 23:34:05.964$q$, $q$2026-12-08 23:34:05.964$q$),
(242, $q$daefaf47-ce7e-4861-b945-3a2d8a4d7d9c$q$, 56, $q$CALLOUT$q$, $q$Pada soal DP pencacahan banyaknya cara dengan modulo `10^9 + 7`, jangan hanya melakukan `% MOD` satu kali di baris `cout` paling akhir! Penjumlahan `dp` sudah melampaui batas `long long` hanya dalam 70 langkah, jadi lakukan `% MOD` di SETIAP operasi penjumlahan transisi.$q$, NULL, $q$PERINGATAN$q$, 3, $q$2026-12-08 23:34:05.964$q$, $q$2026-12-08 23:34:05.964$q$),
(243, $q$a9a9740b-92e0-4ab9-b742-86bc3b0d525b$q$, 56, $q$TEXT$q$, $q$Soal:
Sebuah robot berada di petak kiri-atas `(1, 1)` pada papan berukuran `4 x 4` (baris 1..4 dari atas ke bawah, kolom 1..4 dari kiri ke kanan) dan ingin mencapai petak kanan-bawah `(4, 4)`. Pada setiap langkah, robot hanya boleh berpindah 1 petak ke KANAN atau 1 petak ke BAWAH. Apabila petak `(2, 3)` tertutup batu penghalang sehingga tidak boleh diinjak, berapa banyak rute berbeda yang dapat ditempuh robot?
A. 8 rute
B. 9 rute
C. 10 rute
D. 11 rute
E. 12 rute

Pembahasan:
1. Isi tabel DP `dp[r][c] = dp[r-1][c] + dp[r][c-1]` baris demi baris dengan `dp[2][3] = 0`:
   - Baris 1 : `[1, 1, 1, 1]`
   - Baris 2 : `(2,1) = 1`, `(2,2) = 1 + 1 = 2`, `(2,3) = 0 (batu!)`, `(2,4) = 1 + 0 = 1` -> `[1, 2, 0, 1]`
   - Baris 3 : `(3,1) = 1`, `(3,2) = 1 + 2 = 3`, `(3,3) = 0 + 3 = 3`, `(3,4) = 1 + 3 = 4` -> `[1, 3, 3, 4]`
   - Baris 4 : `(4,1) = 1`, `(4,2) = 1 + 3 = 4`, `(4,3) = 3 + 4 = 7`, `(4,4) = 4 + 7 = 11` -> `[1, 4, 7, 11]`
2. Uji silang dengan kombinatorika komplemen: total rute bebas tanpa batu (3 Kanan, 3 Bawah) = C(6, 3) = 20. Rute yang menginjak batu `(2, 3)` = [rute `(1,1)->(2,3)` = C(3, 1) = 3] dikali [rute `(2,3)->(4,4)` = C(3, 1) = 3] = 9. Maka rute aman = 20 - 9 = 11 rute.
Jawaban: D$q$, NULL, $q$Contoh Soal & Pembahasan Terbimbing$q$, 4, $q$2026-12-08 23:34:05.964$q$, $q$2026-12-08 23:34:05.964$q$);
SELECT setval(pg_get_serial_sequence('"lesson_content_blocks"','id'), (SELECT MAX(id) FROM "lesson_content_blocks"));

-- learning_programs (3)
INSERT INTO "learning_programs" ("id", "uuid", "name", "slug", "description", "is_active", "created_at", "updated_at", "deleted_at") VALUES
(1, $q$dd957458-ccdf-455e-b148-a57e0e6b3de4$q$, $q$UTBK-SNBT 2026$q$, $q$utbk-snbt-2026$q$, $q$Simulasi Tes Potensi Skolastik (TPS) dan Tes Literasi seleksi masuk Perguruan Tinggi Negeri dengan pembobotan tingkat kesulitan butir soal dan pembahasan terstruktur.$q$, true, $q$2026-12-08 23:34:06.630$q$, $q$2026-12-08 23:34:06.630$q$, NULL),
(2, $q$6045dcc1-1e6a-4b57-bfd4-d33a915d39d1$q$, $q$Ujian Mandiri PTN & TKA SMA$q$, $q$ujian-mandiri-tka-sma$q$, $q$Latihan pendalaman Tes Kemampuan Akademik (TKA) Matematika Tingkat Lanjut, Fisika, Kimia, Biologi, dan Ekonomi untuk seleksi mandiri PTN seperti SIMAK UI, UTUL UGM, dan SM ITB.$q$, true, $q$2026-12-08 23:34:06.645$q$, $q$2026-12-08 23:34:06.645$q$, NULL),
(3, $q$472b2465-8bb1-471c-ab7a-2a1cd0bcac33$q$, $q$Olimpiade Sains Nasional (OSN)$q$, $q$olimpiade-sains-nasional$q$, $q$Paket seleksi berjenjang tingkat Kabupaten/Kota hingga Provinsi untuk menguji ketajaman algoritmika, pemrograman kompetitif, kombinatorika, dan matematika diskrit.$q$, true, $q$2026-12-08 23:34:06.662$q$, $q$2026-12-08 23:34:06.662$q$, NULL);
SELECT setval(pg_get_serial_sequence('"learning_programs"','id'), (SELECT MAX(id) FROM "learning_programs"));

-- tryout_packages (6)
INSERT INTO "tryout_packages" ("id", "uuid", "program_id", "title", "description", "total_duration_minutes", "is_free", "start_time", "end_time", "is_active", "created_at", "updated_at", "deleted_at") VALUES
(1, $q$2855d0de-c051-4cc8-b736-349b91048457$q$, 1, $q$Tryout Akbar UTBK-SNBT 2026 #1: TPS Penalaran & Kuantitatif$q$, $q$Simulasi terbuka untuk mengukur kesiapan dasar Tes Potensi Skolastik pada subtes Penalaran Umum dan Pengetahuan Kuantitatif lengkap dengan analisis langkah penyelesaian.$q$, 60, true, $q$2026-12-01 23:34:02.685$q$, $q$2027-03-08 23:34:02.685$q$, true, $q$2026-12-08 23:34:06.678$q$, $q$2026-12-08 23:34:06.678$q$, NULL),
(2, $q$79bba5ee-d912-45b2-a9ec-77a3863cf042$q$, 1, $q$Tryout Intensif UTBK-SNBT #2: Literasi Indonesia & Bahasa Inggris$q$, $q$Latihan wacana panjang setara ujian asli untuk menguji ketajaman evaluasi argumen ilmiah, sintesis antarteks, kosakata akademik kontekstual, dan analisis sikap penulis.$q$, 55, false, $q$2026-12-01 23:34:02.685$q$, $q$2027-03-08 23:34:02.685$q$, true, $q$2026-12-08 23:34:07.004$q$, $q$2026-12-08 23:34:07.004$q$, NULL),
(3, $q$06793a5b-c05b-4939-bc0a-026891460e68$q$, 1, $q$Tryout Fokus UTBK-SNBT #3: PBM, PPU & Penalaran Matematika$q$, $q$Uji ketelitian kaidah kebahasaan EYD V, analisis pola kalimat dan kriptografi PPU, serta ketangkasan memodelkan soal cerita kontekstual Penalaran Matematika.$q$, 50, true, $q$2026-12-01 23:34:02.685$q$, $q$2027-03-08 23:34:02.685$q$, true, $q$2026-12-08 23:34:07.242$q$, $q$2026-12-08 23:34:07.242$q$, NULL),
(4, $q$df28b7aa-de0f-4c2f-be9b-ae623099dead$q$, 2, $q$Simulasi Ujian Mandiri PTN Saintek: Matematika Lanjut & Fisika$q$, $q$Simulasi tingkat kesulitan SIMAK UI dan UTUL UGM mencakup kalkulus limit-turunan-integral, matriks transformasi, polinomial, mekanika Newton, tumbukan, dan rangkaian listrik arus searah.$q$, 60, false, $q$2026-12-01 23:34:02.685$q$, $q$2027-03-08 23:34:02.685$q$, true, $q$2026-12-08 23:34:07.510$q$, $q$2026-12-08 23:34:07.510$q$, NULL),
(5, $q$e279f462-6fa3-4ac2-aaef-94179b444ab4$q$, 2, $q$Simulasi TKA SMA: Kimia, Biologi & Ekonomi Pasar$q$, $q$Latihan terpadu lintas mata pelajaran pilihan TKA SMA meliputi larutan penyangga, kinetika dan elektrokimia, metabolisme sel, genetika Mendel, mekanisme pasar, serta akuntansi.$q$, 60, true, $q$2026-12-01 23:34:02.685$q$, $q$2027-03-08 23:34:02.685$q$, true, $q$2026-12-08 23:34:07.760$q$, $q$2026-12-08 23:34:07.760$q$, NULL),
(6, $q$c7a86d69-7e21-4285-a333-68aab429c59c$q$, 3, $q$Tryout Seleksi OSN-K Informatika & Matematika Diskrit 2026$q$, $q$Simulasi seleksi Olimpiade Sains Nasional tingkat Kabupaten/Kota yang menguji penelusuran rekursi, pencarian biner, operasi bitwise, optimasi DP-greedy, kombinatorika, dan teori bilangan.$q$, 75, false, $q$2026-12-01 23:34:02.685$q$, $q$2027-03-08 23:34:02.685$q$, true, $q$2026-12-08 23:34:08.052$q$, $q$2026-12-08 23:34:08.052$q$, NULL);
SELECT setval(pg_get_serial_sequence('"tryout_packages"','id'), (SELECT MAX(id) FROM "tryout_packages"));

-- tryout_subtests (12)
INSERT INTO "tryout_subtests" ("id", "uuid", "package_id", "subtest_name", "duration_minutes", "question_count", "order_index", "created_at", "updated_at", "deleted_at") VALUES
(1, $q$5850ee20-d73e-48f9-9867-e815a75e487f$q$, 1, $q$Penalaran Umum (PU)$q$, 30, 5, 1, $q$2026-12-08 23:34:06.698$q$, $q$2026-12-08 23:34:06.698$q$, NULL),
(2, $q$ffe6d556-9284-484c-8011-ccc7ad4324ba$q$, 1, $q$Pengetahuan Kuantitatif (PK)$q$, 30, 5, 2, $q$2026-12-08 23:34:06.867$q$, $q$2026-12-08 23:34:06.867$q$, NULL),
(3, $q$ed5b5113-9027-46b7-809f-faf90cdd0a20$q$, 2, $q$Literasi Bahasa Indonesia$q$, 25, 5, 1, $q$2026-12-08 23:34:07.027$q$, $q$2026-12-08 23:34:07.027$q$, NULL),
(4, $q$96a06b5c-a3e3-4512-b460-fe31be2995ed$q$, 2, $q$Literasi Bahasa Inggris$q$, 30, 5, 2, $q$2026-12-08 23:34:07.134$q$, $q$2026-12-08 23:34:07.134$q$, NULL),
(5, $q$07211e43-2df4-49f1-8fb2-118f2590c513$q$, 3, $q$PBM & PPU Kebahasaan$q$, 25, 5, 1, $q$2026-12-08 23:34:07.258$q$, $q$2026-12-08 23:34:07.258$q$, NULL),
(6, $q$a9f546e9-4744-48e0-b424-9204936572d1$q$, 3, $q$Penalaran Matematika Kontekstual$q$, 25, 5, 2, $q$2026-12-08 23:34:07.400$q$, $q$2026-12-08 23:34:07.400$q$, NULL),
(7, $q$5a42ea30-f3fe-461d-8b21-0d1077a93e6e$q$, 4, $q$Matematika Tingkat Lanjut$q$, 30, 5, 1, $q$2026-12-08 23:34:07.522$q$, $q$2026-12-08 23:34:07.522$q$, NULL),
(8, $q$d2c80156-97ee-450a-bf04-1403862471d3$q$, 4, $q$Fisika Mekanika & Listrik$q$, 30, 5, 2, $q$2026-12-08 23:34:07.642$q$, $q$2026-12-08 23:34:07.642$q$, NULL),
(9, $q$f37deb94-b042-4d62-a100-755e731122da$q$, 5, $q$Kimia & Biologi Molekuler$q$, 30, 5, 1, $q$2026-12-08 23:34:07.779$q$, $q$2026-12-08 23:34:07.779$q$, NULL),
(10, $q$6c1c1c4a-74c7-46ba-80a2-933beb4146dc$q$, 5, $q$Ekonomi Mikro & Makro$q$, 30, 5, 2, $q$2026-12-08 23:34:07.903$q$, $q$2026-12-08 23:34:07.903$q$, NULL),
(11, $q$39b63ea3-cb42-4e9c-aa98-96b736631e11$q$, 6, $q$Algoritmika & Logika Pemrograman$q$, 40, 5, 1, $q$2026-12-08 23:34:08.065$q$, $q$2026-12-08 23:34:08.065$q$, NULL),
(12, $q$f2a58435-aace-482e-b6a4-8050235a5d4f$q$, 6, $q$Kombinatorika & Teori Bilangan$q$, 35, 5, 2, $q$2026-12-08 23:34:08.183$q$, $q$2026-12-08 23:34:08.183$q$, NULL);
SELECT setval(pg_get_serial_sequence('"tryout_subtests"','id'), (SELECT MAX(id) FROM "tryout_subtests"));

-- tryout_questions (60)
INSERT INTO "tryout_questions" ("id", "uuid", "subtest_id", "question_text", "image_url", "question_type", "explanation_text", "difficulty_weight", "order_index", "created_at", "updated_at", "deleted_at") VALUES
(1, $q$fdde9796-6526-42eb-96a0-472f4019d681$q$, 1, $q$Semua peserta yang lolos seleksi tahap kedua wajib menyerahkan portofolio riset orisinal. Sebagian anggota ekstrakurikuler karya ilmiah di SMAN 4 lolos seleksi tahap kedua. Simpulan manakah yang PASTI BENAR?$q$, $q$/diagrams/silogisme-diagram-venn.svg$q$, $q$MULTIPLE_CHOICE$q$, $q$Misalkan L = lolos tahap kedua, P = wajib menyerahkan portofolio riset, dan K = anggota karya ilmiah SMAN 4. Premis 1 menyatakan L berada seluruhnya di dalam P (Semua L adalah P). Premis 2 menyatakan K beririsan dengan L (Sebagian K adalah L). Karena seluruh L merupakan bagian dari P, irisan K dan L otomatis berada di dalam P. Jadi, sebagian anggota ekstrakurikuler karya ilmiah di SMAN 4 wajib menyerahkan portofolio riset orisinal.$q$, 1.2, 1, $q$2026-12-08 23:34:06.733$q$, $q$2026-12-08 23:34:06.733$q$, NULL),
(2, $q$7dfb27fe-ab1e-4351-b955-8f3408a2be0c$q$, 1, $q$Jika kelembapan gudang penyimpanan melebihi batas aman dan karung tidak dilapisi plastik kedap udara, maka biji kopi mengalami kontaminasi jamur. Hasil inspeksi akhir pekan menunjukkan bahwa biji kopi di gudang TIDAK mengalami kontaminasi jamur. Simpulan yang sah secara logika adalah...$q$, $q$/diagrams/logika-tabel-kebenaran.svg$q$, $q$MULTIPLE_CHOICE$q$, $q$Bentuk premis adalah (P ^ Q) -> R, dengan P = kelembapan melebihi batas aman, Q = karung tidak dilapisi plastik kedap udara, dan R = biji kopi terkontaminasi jamur. Fakta menunjukkan ~R. Dengan Modus Tollens dan Hukum De Morgan diperoleh ~(P ^ Q) === ~P v ~Q, yaitu: kelembapan gudang tidak melebihi batas aman ATAU karung telah dilapisi plastik kedap udara.$q$, 1.5, 2, $q$2026-12-08 23:34:06.766$q$, $q$2026-12-08 23:34:06.766$q$, NULL),
(3, $q$7a7fd427-6c44-4848-9462-d7d8f53e61e1$q$, 1, $q$Dinas Perhubungan Kota X mencatat bahwa angka kecelakaan lalu lintas di persimpangan utama turun sebesar 32 persen dalam tiga bulan setelah pemasangan kamera tilang elektronik. Kepala dinas menyimpulkan bahwa pemasangan kamera tilang elektronik merupakan faktor utama yang berhasil menekan angka kecelakaan di persimpangan tersebut. Manakah fakta berikut yang, jika benar, PALING MEMPERLEMAH simpulan kepala dinas?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Untuk memperlemah klaim kausalitas (kamera tilang menyebabkan kecelakaan turun), kita mencari variabel pengganggu/penyebab alternatif yang terjadi bersamaan. Jika tepat tiga bulan lalu seluruh kendaraan truk angkutan berat dialihkan ke jalan tol lingkar luar yang baru diresmikan, maka penurunan kecelakaan di persimpangan kota sangat mungkin disebabkan oleh berkurangnya lalu lintas kendaraan berat, bukan semata oleh kamera tilang.$q$, 1.7, 3, $q$2026-12-08 23:34:06.792$q$, $q$2026-12-08 23:34:06.792$q$, NULL),
(4, $q$ade930d3-880b-4b34-a6cb-998be09972b6$q$, 1, $q$Perhatikan barisan bilangan berikut: 3, 20, 7, 17, 15, 14, 31, p, q. Nilai dari p + q yang tepat untuk melanjutkan keteraturan barisan tersebut adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Barisan naik-turun terdiri atas dua larik selang-seling. Larik suku ganjil (U1, U3, U5, U7, U9): 3, 7, 15, 31, q memiliki selisih +4, +8, +16, sehingga suku berikutnya bertambah +32 menghasilkan q = 31 + 32 = 63. Larik suku genap (U2, U4, U6, U8): 20, 17, 14, p memiliki selisih konstan -3, sehingga p = 14 - 3 = 11. Maka p + q = 11 + 63 = 74.$q$, 1.4, 4, $q$2026-12-08 23:34:06.816$q$, $q$2026-12-08 23:34:06.816$q$, NULL),
(5, $q$cd63a033-0dfa-4261-85cf-85a18c96ab12$q$, 1, $q$Sebuah kedai sangrai mencampur biji kopi Arabika dan Robusta dengan perbandingan massa 3 : 5. Ketika ke dalam wadah ditambahkan 6 kg biji kopi Arabika murni, perbandingan massa Arabika terhadap Robusta berubah menjadi 9 : 10. Berapakah total massa campuran kopi mula-mula sebelum penambahan?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Misalkan massa awal Arabika = 3k kg dan Robusta = 5k kg (total awal = 8k kg). Setelah ditambah 6 kg Arabika, berlaku (3k + 6) / (5k) = 9 / 10. Kalikan silang: 10(3k + 6) = 9(5k) -> 30k + 60 = 45k -> 15k = 60 -> k = 4. Maka total massa campuran mula-mula adalah 8k = 8 * 4 = 32 kg.$q$, 1.6, 5, $q$2026-12-08 23:34:06.847$q$, $q$2026-12-08 23:34:06.847$q$, NULL),
(6, $q$23f706a5-61b1-4a49-b099-e6a09876b6c9$q$, 2, $q$Jika pasangan bilangan real (x, y) memenuhi sistem persamaan linear 2x + 3y = 19 dan x - y = 2, maka nilai dari x^2 + y^2 adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Dari persamaan kedua diperoleh x = y + 2. Substitusikan ke persamaan pertama: 2(y + 2) + 3y = 19 -> 2y + 4 + 3y = 19 -> 5y = 15 -> y = 3. Maka x = 3 + 2 = 5. Nilai x^2 + y^2 = 5^2 + 3^2 = 25 + 9 = 34.$q$, 1.3, 1, $q$2026-12-08 23:34:06.891$q$, $q$2026-12-08 23:34:06.891$q$, NULL),
(7, $q$798cb358-9477-47c1-927c-beb5cc44c3b4$q$, 2, $q$Diketahui fungsi f memenuhi persamaan f(x - 2) = 3x + 4 untuk setiap bilangan real x, serta fungsi g(x) = 2x - 1. Nilai dari komposisi (f o g)(3) adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Hitung terlebih dahulu nilai fungsi bagian dalam: g(3) = 2(3) - 1 = 5. Selanjutnya kita mencari nilai f(5) dari hubungan f(x - 2) = 3x + 4. Agar isi di dalam kurung bernilai 5, pilih x - 2 = 5 sehingga x = 7. Substitusikan x = 7 ke ruas kanan: f(5) = 3(7) + 4 = 25.$q$, 1.4, 2, $q$2026-12-08 23:34:06.916$q$, $q$2026-12-08 23:34:06.916$q$, NULL),
(8, $q$edd5d51a-9e3c-4ada-bc77-893c61491b02$q$, 2, $q$Pada segitiga ABC, titik D terletak pada sisi AB dan titik E terletak pada sisi AC sedemikian sehingga ruas garis DE sejajar dengan BC. Diketahui panjang AD = 6 cm, DB = 3 cm, dan luas segitiga ADE adalah 24 cm^2. Berapakah luas daerah trapesium BDEC?$q$, $q$/diagrams/geometri-kesebangunan.svg$q$, $q$MULTIPLE_CHOICE$q$, $q$Panjang sisi utuh AB = AD + DB = 6 + 3 = 9 cm. Karena DE sejajar BC, segitiga ADE sebangun dengan segitiga ABC dengan rasio sisi k = AD / AB = 6 / 9 = 2/3. Perbandingan luas adalah kuadrat rasio sisi: Luas(ADE) / Luas(ABC) = (2/3)^2 = 4/9. Karena 4 bagian setara dengan 24 cm^2 (1 bagian = 6 cm^2), maka luas trapesium BDEC yang mewakili 9 - 4 = 5 bagian adalah 5 * 6 = 30 cm^2.$q$, 1.6, 3, $q$2026-12-08 23:34:06.938$q$, $q$2026-12-08 23:34:06.938$q$, NULL),
(9, $q$a045ab06-749a-4379-b842-8ba5d2feb145$q$, 2, $q$Diketahui bilangan real a memenuhi selang -1 < a < 0. Manakah hubungan yang benar antara kuantitas P dan Q berikut berdasarkan informasi yang diberikan?
P = a^2 - a
Q = a^3 + 1$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Uji dua nilai pecahan negatif berbeda di dalam interval (-1, 0). Pertama, pilih a = -0,5: diperoleh P = (-0,5)^2 - (-0,5) = 0,25 + 0,50 = 0,75, sedangkan Q = (-0,5)^3 + 1 = -0,125 + 1 = 0,875 (di sini P < Q). Kedua, pilih a = -0,9 (mendekati -1): diperoleh P = (-0,9)^2 - (-0,9) = 0,81 + 0,90 = 1,71, sedangkan Q = (-0,9)^3 + 1 = -0,729 + 1 = 0,271 (di sini P > Q). Karena tanda ketaksamaan berubah tergantung nilai a di dalam interval, hubungan antara P dan Q tidak dapat ditentukan secara tunggal.$q$, 1.9, 4, $q$2026-12-08 23:34:06.967$q$, $q$2026-12-08 23:34:06.967$q$, NULL),
(10, $q$54deb8ba-0b6e-422c-9739-57f7937d327b$q$, 2, $q$Berapakah rata-rata hitung dari tiga bilangan real p, q, dan r?
Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.
(1) p + q = 15
(2) r - 3 = 6$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Rata-rata ketiganya adalah (p + q + r) / 3. Uji Pernyataan (1) saja: diketahui p + q = 15, tetapi nilai r tidak diketahui sehingga belum cukup. Uji Pernyataan (2) saja: diketahui r = 9, tetapi jumlah p + q tidak diketahui sehingga belum cukup. Gabungkan Pernyataan (1) dan (2): p + q + r = 15 + 9 = 24, sehingga rata-ratanya tunggal dan pasti yaitu 24 / 3 = 8. Jadi, DUA pernyataan bersama-sama cukup, tetapi SATU pernyataan saja tidak cukup.$q$, 1.5, 5, $q$2026-12-08 23:34:06.988$q$, $q$2026-12-08 23:34:06.988$q$, NULL),
(11, $q$60a4bcf1-15db-4e33-885f-478b1ddef4ce$q$, 3, $q$Bacalah teks berikut!
"Ekosistem hutan mangrove pesisir dikenal sebagai penyimpan karbon biru (blue carbon) yang sangat efisien. Berbeda dengan hutan hujan daratan yang menyimpan sebagian besar karbonnya pada biomassa batang pohon di atas tanah, hingga 75 persen cadangan karbon hutan mangrove justru terkunci di dalam lapisan sedimen lumpur anaerob di bawah akar. Kondisi lumpur yang miskin oksigen memperlambat laju pembusukan serasah organik oleh mikroba hingga berabad-abad. Namun, ketika lahan mangrove dikeringkan untuk alih fungsi tambak intensif, paparan oksigen langsung mengaktifkan bakteri pengurai yang melepaskan cadangan karbon purba tersebut kembali ke atmosfer sebagai gas rumah kaca."

Gagasan utama paragraf di atas adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Paragraf menjelaskan mengapa ekosistem mangrove mampu menyimpan cadangan karbon biru dalam sedimen lumpur anaerob secara efektif serta risiko pelepasan karbon tersebut apabila sedimennya terekspos oksigen akibat alih fungsi lahan. Opsi B merangkum mekanisme penyimpanan karbon sedimen mangrove sekaligus dampak kerusakannya secara utuh.$q$, 1.3, 1, $q$2026-12-08 23:34:07.042$q$, $q$2026-12-08 23:34:07.042$q$, NULL),
(12, $q$c1b1cca0-6c68-46dc-9b49-6145fd5c4294$q$, 3, $q$Berdasarkan teks tentang ekosistem karbon biru mangrove pada soal sebelumnya, simpulan tersirat yang PALING TEPAT adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Teks menyebutkan bahwa 75% karbon tersimpan di sedimen lumpur anaerob dan langsung terlepas ketika lahan dikeringkan/terpapar oksigen. Artinya, menjaga keutuhan kondisi basah (hidrologi) tanah sedimen mangrove sama krusialnya dengan menjaga tegakan pohonnya dalam mencegah emisi karbon.$q$, 1.5, 2, $q$2026-12-08 23:34:07.059$q$, $q$2026-12-08 23:34:07.059$q$, NULL),
(13, $q$7209a09d-4809-43ea-99e0-3792272d782c$q$, 3, $q$Tim peneliti ergonomi visual mengemukakan argumen: "Pekerja desain grafis yang menerapkan aturan istirahat mata 20-20-20 (setiap 20 menit menatap objek sejauh 20 kaki selama 20 detik) melaporkan penurunan keluhan mata kering sebesar 45 persen dibandingkan kelompok yang bekerja dua jam tanpa jeda. Hal ini menunjukkan bahwa relaksasi berkala otot siliaris dan frekuensi kedipan saat jeda efektif mencegah kelelahan visual digital."

Pernyataan manakah yang PALING MEMPERKUAT argumen tim peneliti tersebut?$q$, $q$/diagrams/wacana-struktur-argumen.svg$q$, $q$MULTIPLE_CHOICE$q$, $q$Argumen peneliti menghubungkan praktik jeda 20-20-20 dengan mekanisme frekuensi kedipan serta relaksasi otot mata pada kondisi variabel lain terkendali. Bukti bahwa kedua kelompok bekerja di ruangan dengan tingkat kelembapan udara, kecerahan layar, dan durasi kerja total yang identik serta pengukuran sensor menunjukkan frekuensi kedipan pulih signifikan saat jeda secara langsung mengonfirmasi mekanisme kausal dan menutup variabel pengganggu.$q$, 1.6, 3, $q$2026-12-08 23:34:07.081$q$, $q$2026-12-08 23:34:07.081$q$, NULL),
(14, $q$b6eeb9da-2ada-4e10-a103-149605a5ac83$q$, 3, $q$Teks 1:
Tanaman sorgum memiliki perakaran dalam yang tahan terhadap cekaman kekeringan di lahan marginal Nusa Tenggara. Biji sorgum bebas gluten dengan indeks glikemik lebih rendah dibandingkan beras putih, menjadikannya kandidat diversifikasi pangan lokal yang menyehatkan.

Teks 2:
Adopsi sorgum oleh industri kuliner rumah tangga masih terkendala oleh terbatasnya mesin penyosoh kulit ari di tingkat desa. Tanpa penyosohan yang tepat, kandungan tanin pada lapisan luar biji sorgum meninggalkan rasa sepat yang kurang disukai konsumen perkotaan.

Hubungan isi antara Teks 1 dan Teks 2 yang paling tepat adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Teks 1 menguraikan keunggulan agronomis dan gizi sorgum sebagai pangan alternatif, sedangkan Teks 2 menjelaskan hambatan teknologi pengolahan pascapanen yang membuat penerimaannya di tingkat konsumen masih terbatas.$q$, 1.4, 4, $q$2026-12-08 23:34:07.102$q$, $q$2026-12-08 23:34:07.102$q$, NULL),
(15, $q$e671768e-f5bd-4dce-8a09-ef4021eb5e7d$q$, 3, $q$Laporan pembangkitan listrik Provinsi Z mencatat total produksi tahun 2024 sebesar 2.000 GWh (porsi panas bumi 25%, tenaga air 35%, dan termal fosil 40%). Pada tahun 2025, total produksi meningkat menjadi 3.000 GWh dengan porsi panas bumi 20%, tenaga air 45%, dan termal fosil 35%. Pernyataan manakah yang BENAR berdasarkan laporan tersebut?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Hitung produksi absolut panas bumi: tahun 2024 = 25% * 2.000 = 500 GWh; tahun 2025 = 20% * 3.000 = 600 GWh (naik 100 GWh meskipun persentase porsinya turun dari 25% ke 20%!). Cek energi terbarukan gabungan (panas bumi + air) tahun 2025 = 20% + 45% = 65% (> 50%). Cek termal fosil: 2024 = 40% * 2.000 = 800 GWh; 2025 = 35% * 3.000 = 1.050 GWh. Maka Opsi C benar.$q$, 1.6, 5, $q$2026-12-08 23:34:07.118$q$, $q$2026-12-08 23:34:07.118$q$, NULL),
(16, $q$bf38cd21-9a08-492a-a508-d344a3fd9177$q$, 4, $q$Read the excerpt below:
"While urban rooftop gardens cannot completely replace large-scale rural agricultural supply chains, empirical monitoring across dense metropolitan districts indicates that vegetated roofs measurably mitigate the urban heat-island effect, retain stormwater runoff, and shorten distribution routes for perishable leafy greens."

What is the author's attitude toward urban rooftop gardens?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Klausa pembuka "While... cannot completely replace..." merupakan pengakuan realistis atas batasan skala (konsesi), sedangkan klausa induknya menegaskan manfaat terukur secara positif ("measurably mitigate... retain... shorten"). Sikap ini disebut balanced and supportive.$q$, 1.4, 1, $q$2026-12-08 23:34:07.144$q$, $q$2026-12-08 23:34:07.144$q$, NULL),
(17, $q$2dbd2f53-0f0c-489c-abb5-e7eee459a4c4$q$, 4, $q$Read the following paragraph:
"Exposure to short-wavelength blue light from handheld screens late at night suppresses pineal melatonin secretion, thereby delaying circadian sleep onset. Adolescents appear particularly susceptible because their crystalline lenses transmit a higher fraction of blue wavelengths to retinal photoreceptors than adult lenses do."

The word "susceptible" in the second sentence is closest in meaning to...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Dalam konteks medis-biologis di atas, remaja dijelaskan lebih rentan/peka ("particularly susceptible") terhadap penekanan melatonin karena lensa mata mereka meneruskan fraksi cahaya biru lebih tinggi. Padanan kata paling tepat untuk "susceptible" adalah "vulnerable".$q$, 1.3, 2, $q$2026-12-08 23:34:07.161$q$, $q$2026-12-08 23:34:07.161$q$, NULL),
(18, $q$1bb0104d-1075-4f4b-8e27-77afa4afca2c$q$, 4, $q$Read the passage below:
"Until the late 1970s, marine biologists assumed that all complex ecosystems ultimately depended on solar energy captured by photosynthetic organisms near the ocean surface. The discovery of thriving giant tube-worm colonies around deep-sea hydrothermal vents, located more than two thousand meters below the sunlit zone, overturned this assumption. At these vents, symbiotic bacteria oxidize hydrogen sulfide erupting from the seafloor to synthesize organic compounds without a single photon of sunlight."

What can be reasonably inferred from the passage?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Sebelum penemuan ventilasi hidrotermal akhir 1970-an, ilmuwan mengira semua ekosistem kompleks bergantung pada energi matahari (fotosintesis). Penemuan bakteri kemosintesis pengoksidasi hidrogen sulfida di kedalaman >2.000 meter membuktikan bahwa produksi senyawa organik primer dapat berlangsung melalui energi kimia anorganik tanpa cahaya matahari.$q$, 1.6, 3, $q$2026-12-08 23:34:07.180$q$, $q$2026-12-08 23:34:07.180$q$, NULL),
(19, $q$bfb87ca0-f97b-4d33-a7c2-e62f89d302f2$q$, 4, $q$Read the online student forum thread below on digital note-taking versus handwriting in high school lectures:
- Maya: "Typing notes on a tablet lets me capture every formula and diagram from fast-paced chemistry slides. Having searchable folders saved me hours during final exam review."
- Omar: "Studies show that students who type verbatim often process concepts shallowly. Writing by hand forces you to summarize in your own words, which strengthens long-term recall."
- Elena: "Omar makes a valid point about passive transcription, yet the medium itself is not the culprit. Using a stylus on a tablet or typing structured Cornell summaries still demands active paraphrasing while keeping Maya's searchability."

How does Elena respond to the discussion between Maya and Omar?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Elena mengakui poin Omar tentang bahaya menyalin pasif kata demi kata ("passive transcription"), namun menegaskan bahwa masalahnya terletak pada strategi merangkum aktif, bukan alatnya, sehingga menggabungkan keunggulan pemrosesan aktif Omar dan kemudahan pencarian digital Maya.$q$, 1.6, 4, $q$2026-12-08 23:34:07.199$q$, $q$2026-12-08 23:34:07.199$q$, NULL),
(20, $q$e30b426a-1346-474b-b84a-ebd5e778c9ea$q$, 4, $q$Passage A:
Mycelium-based packaging is grown by binding agricultural husks with fungal root filaments inside reusable molds, then heat-drying the block to halt growth. Unlike expanded polystyrene foam, discarded mycelium blocks decompose naturally in garden soil within six weeks.

Passage B:
Despite its ecological appeal, mycelium foam absorbs ambient humidity far more readily than petroleum plastics. Without a plant-wax coating, prolonged storage in tropical warehouses can soften the cushioning structure and reduce its crush resistance during shipping.

What is the relationship between Passage A and Passage B?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Passage A menjelaskan proses pembuatan dan keunggulan keteruraian hayati kemasan miselium dibandingkan styrofoam, sedangkan Passage B menyoroti keterbatasan teknis daya tahan kelembapannya di gudang beriklim tropis apabila tidak diberi lapisan pelindung.$q$, 1.5, 5, $q$2026-12-08 23:34:07.213$q$, $q$2026-12-08 23:34:07.213$q$, NULL),
(21, $q$dfa63a34-7b7c-4163-9aab-704588bf197d$q$, 5, $q$Manakah di antara kalimat berikut yang SELURUH penulisan huruf kapital dan gabungan katanya telah mematuhi kaidah EYD Edisi V?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Evaluasi tiap kalimat: (A) salah pada "antar provinsi" (seharusnya "antarprovinsi") dan "Kerjasama" ("Kerja sama"); (B) benar: "Danau Singkarak" (geografi + nama diri = kapital), "kacang bogor" (nama jenis hayati = kecil), "ukiran Jepara" (karya budaya daerah = Jepara kapital), dan "bekerja sama" (hanya awalan ber- = pisah); (C) salah pada "menanda tangani" (konfiks meN-i wajib serangkai "menandatangani"); (D) salah pada "pasca panen" ("pascapanen"); (E) salah pada "Sekalipun" jika bermakna satu kali pun atau "di sampingkan" (pasif wajib serangkai "disampingkan").$q$, 1.3, 1, $q$2026-12-08 23:34:07.271$q$, $q$2026-12-08 23:34:07.271$q$, NULL),
(22, $q$be45217e-34b4-42b3-a9b8-eba810220ed6$q$, 5, $q$Perhatikan kalimat tidak efektif berikut:
"Bagi seluruh peserta olimpiade astronomi diwajibkan melakukan kalibrasi teleskop, pencatatan koordinat bintang, dan mengumpulkan lembar observasi sebelum pukul lima pagi."

Perbaikan yang tepat agar kalimat tersebut memenuhi syarat kesepadanan subjek dan kesejajaran bentuk (paralelisme) adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Kata depan "Bagi" di awal kalimat menghilangkan fungsi Subjek sebelum predikat pasif "diwajibkan", sehingga kata "Bagi" harus dihapus. Selain itu, perincian objek setelah verba "melakukan" terdiri atas nomina "kalibrasi...", nomina "pencatatan...", tetapi unsur ketiga berupa verba aktif "mengumpulkan...". Agar paralel sebagai nomina, ubah "mengumpulkan" menjadi "pengumpulan".$q$, 1.4, 2, $q$2026-12-08 23:34:07.299$q$, $q$2026-12-08 23:34:07.299$q$, NULL),
(23, $q$981aa827-9fa9-4ebd-89b6-470adc1c66e3$q$, 5, $q$Manakah kalimat di bawah ini yang menggunakan tanda koma dan kosakata baku KBBI secara TEPAT?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Cek kata baku & koma: (A) salah pada "analisa" (baku: analisis) dan "resiko" (baku: risiko); (B) salah karena memakai koma sebelum "karena" saat induk mendahului anak kalimat serta kata "praktek" (baku: praktik); (C) salah pada "Namun demikian" (rancu) dan tanpa koma perincian 3 unsur; (D) benar: anak kalimat mendahului induk kalimat dipisah koma ("Ketika kelembapan udara meningkat,"), kata "memengaruhi", "kualitas", dan koma perincian "teh, kopi, dan kakao" semuanya baku; (E) salah pada "merubah" (baku: mengubah) dan "jadual" (baku: jadwal).$q$, 1.4, 3, $q$2026-12-08 23:34:07.340$q$, $q$2026-12-08 23:34:07.340$q$, NULL),
(24, $q$dc94c468-f785-408d-b449-40023ff6a67a$q$, 5, $q$Perhatikan kalimat berikut:
"Sejak awal dekade ini, pusat vulkanologi nasional memantau aktivitas kegempaan gunung api bawah laut."

Kalimat manakah yang memiliki pola fungsi sintaksis SETARA dengan kalimat di atas?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Bedah pola kalimat soal: "Sejak awal dekade ini," = Keterangan (K); "pusat vulkanologi nasional" = Subjek (S); "memantau" = Predikat transitif aktif (P); "aktivitas kegempaan gunung api bawah laut" = Objek (O, dapat dipasifkan). Polanya K - S - P - O. Pada Opsi C: "Melalui satelit cuaca polar," (K) + "badan meteorologi" (S) + "memetakan" (P) + "pergerakan siklon tropis" (O) -> tepat K - S - P - O.$q$, 1.5, 4, $q$2026-12-08 23:34:07.358$q$, $q$2026-12-08 23:34:07.358$q$, NULL),
(25, $q$56cdd70c-cecb-4297-8cd5-5f970866cb38$q$, 5, $q$Dalam suatu bahasa hipotesis diketahui tiga kalimat berikut beserta artinya:
- "kora vemi luno" berarti "peneliti senior menulis"
- "dano vemi sira" berarti "asisten senior datang"
- "dano tupo korazu" berarti "peneliti disapa asisten"

Jika kata "muda" dalam bahasa tersebut adalah "neva", maka terjemahan yang tepat untuk "asisten muda disapa peneliti" adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Irisan kalimat 1 dan 2: "senior" = "vemi", sehingga "kora" = peneliti, "luno" = menulis, "dano" = asisten, dan "sira" = datang (urutan frasa: Nomina + Adjektiva, misalnya "dano neva" = asisten muda). Pada kalimat 3: "dano tupo korazu" berarti "peneliti disapa asisten". Perhatikan pelaku penyapa adalah asisten ("dano", di depan tanpa akhiran), verba adalah "tupo", dan sasaran yang disapa adalah peneliti yang diberi akhiran objek pasif "-zu" ("korazu", di akhir). Maka untuk "asisten muda disapa peneliti", pelaku penyapa adalah peneliti ("kora", di depan), diikuti "tupo", diikuti sasaran "asisten muda" + "-zu" di ujung frasa menjadi "dano nevazu". Susunannya: "kora tupo dano nevazu".$q$, 1.7, 5, $q$2026-12-08 23:34:07.383$q$, $q$2026-12-08 23:34:07.383$q$, NULL),
(26, $q$783ef7c1-d9c2-466d-9524-c3d4f8762908$q$, 6, $q$Gedung perpustakaan kota menerapkan tarif parkir mobil progresif sebagai berikut: 1 jam pertama dikenai biaya tetap Rp5.000, dan setiap 1 jam berikutnya (kelebihan waktu kurang dari 60 menit dihitung penuh 1 jam) dikenai biaya Rp3.000, dengan batas tarif maksimum harian Rp23.000. Jika mobil pengantar rombongan siswa masuk pukul 08.15 dan keluar pukul 13.40 pada hari yang sama, berapakah biaya parkir yang harus dibayar?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Hitung durasi parkir dari pukul 08.15 hingga pukul 13.40: 5 jam 25 menit. Karena kelebihan 25 menit dibulatkan ke atas menjadi 1 jam penuh, total durasi tagihan adalah 6 jam (1 jam pertama + 5 jam berikutnya). Biaya terhitung = Rp5.000 + (5 * Rp3.000) = Rp5.000 + Rp15.000 = Rp20.000. Karena Rp20.000 masih di bawah plafon maksimum harian Rp23.000, biaya yang dibayar adalah Rp20.000.$q$, 1.3, 1, $q$2026-12-08 23:34:07.413$q$, $q$2026-12-08 23:34:07.413$q$, NULL),
(27, $q$5aec54cd-1c29-4594-bfbf-74ffee79307a$q$, 6, $q$Renovasi laboratorium fisika sebuah SMA ditargetkan selesai dalam 20 hari apabila dikerjakan secara konsisten oleh 12 teknisi. Setelah pekerjaan berjalan selama 8 hari, pengiriman material terhambat cuaca buruk sehingga proyek terhenti total selama 4 hari. Agar renovasi laboratorium tetap rampung tepat pada hari ke-20 sesuai jadwal semula, berapa teknisi tambahan yang harus direkrut?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Total beban kerja proyek = 20 hari * 12 teknisi = 240 orang-hari. Beban kerja yang telah diselesaikan dalam 8 hari pertama = 8 * 12 = 96 orang-hari, sehingga sisa beban kerja = 240 - 96 = 144 orang-hari. Sisa hari efektif yang tersedia = 20 - 8 - 4 = 8 hari. Jumlah teknisi yang dibutuhkan pada sisa 8 hari adalah 144 / 8 = 18 teknisi. Maka tambahan teknisi yang harus direkrut = 18 - 12 = 6 teknisi.$q$, 1.5, 2, $q$2026-12-08 23:34:07.437$q$, $q$2026-12-08 23:34:07.437$q$, NULL),
(28, $q$ce828fb0-98c4-46f4-902e-ed1c2c56ad29$q$, 6, $q$Sebuah sepeda balap memiliki roda berbentuk lingkaran dengan jari-jari terluar ban sepanjang 35 cm. Saat digunakan berlatih di lintasan lurus stadion sepanjang 1,32 kilometer tanpa selip, berapa kali roda sepeda tersebut berputar penuh? (Gunakan pi = 22/7)$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Satu putaran penuh roda menempuh jarak sejauh keliling lingkaran: K = 2 * pi * r = 2 * (22/7) * 35 cm = 220 cm = 2,2 meter. Ubah panjang lintasan ke satuan meter: Jarak = 1,32 km = 1.320 meter. Banyaknya putaran roda = Jarak / Keliling = 1.320 / 2,2 = 600 kali putaran penuh.$q$, 1.3, 3, $q$2026-12-08 23:34:07.457$q$, $q$2026-12-08 23:34:07.457$q$, NULL),
(29, $q$1ce5d63a-7b5a-45dc-b86b-9be0466d4ac0$q$, 6, $q$Survei peminatan bidang lomba pada 120 siswa anggota klub sains mencatat data berikut: 70 siswa merupakan siswa kelas XI (42 di antaranya memilih bidang Fisika dan 28 memilih Biologi), sedangkan 50 siswa merupakan siswa kelas XII (20 di antaranya memilih bidang Fisika dan 30 memilih Biologi). Apabila dipanggil satu siswa secara acak dari kelompok siswa yang memilih bidang FISIKA, berapakah peluang siswa tersebut berasal dari kelas XII?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Perhatikan ruang sampel bersyarat pada frasa "dari kelompok siswa yang memilih bidang FISIKA"! Total pemilih bidang Fisika gabungan kelas XI dan XII adalah n(Fisika) = 42 + 20 = 62 siswa. Dari 62 siswa tersebut, yang berasal dari kelas XII berjumlah 20 siswa. Maka peluang bersyarat P(Kelas XII | Fisika) = 20 / 62 = 10 / 31.$q$, 1.5, 4, $q$2026-12-08 23:34:07.470$q$, $q$2026-12-08 23:34:07.470$q$, NULL),
(30, $q$36a590c7-27ad-403f-8629-c9ae7101ae5d$q$, 6, $q$Jumlah peserta pameran inovasi sains sekolah selama empat tahun berturut-turut tercatat sebagai berikut: Tahun 2022 sebanyak 400 siswa, Tahun 2023 sebanyak 500 siswa, Tahun 2024 sebanyak 620 siswa, dan Tahun 2025 sebanyak 775 siswa. Pada periode manakah terjadi laju pertumbuhan persentase tahunan (year-on-year) PALING TINGGI?$q$, $q$/diagrams/statistik-pertumbuhan.svg$q$, $q$MULTIPLE_CHOICE$q$, $q$Hitung persentase pertumbuhan tiap periode terhadap tahun sebelumnya: (1) 2022 ke 2023 = (500 - 400)/400 * 100% = 100/400 = 25,0%; (2) 2023 ke 2024 = (620 - 500)/500 * 100% = 120/500 = 24,0%; (3) 2024 ke 2025 = (775 - 620)/620 * 100% = 155/620 * 100% = 25,0%. Dengan demikian, periode 2022 ke 2023 dan periode 2024 ke 2025 sama-sama mencapai laju pertumbuhan tertinggi sebesar 25,0%.$q$, 1.5, 5, $q$2026-12-08 23:34:07.489$q$, $q$2026-12-08 23:34:07.489$q$, NULL),
(31, $q$3978d847-72be-41e4-bf5b-5662f7c11561$q$, 7, $q$Nilai dari lim_{x->0} (cos(2x) - cos(6x)) / (x * sin(4x)) adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Gunakan identitas selisih kosinus cos A - cos B = -2 * sin((A + B)/2) * sin((A - B)/2): pembilang cos(2x) - cos(6x) = -2 * sin(4x) * sin(-2x) = 2 * sin(4x) * sin(2x). Bagi dengan penyebut x * sin(4x) sehingga faktor sin(4x) saling meniadakan, menyisakan lim_{x->0} [2 * sin(2x)] / x = 2 * 2 = 4.$q$, 1.6, 1, $q$2026-12-08 23:34:07.534$q$, $q$2026-12-08 23:34:07.534$q$, NULL),
(32, $q$616d6e56-46bc-4d11-a851-9e0e46bb0e48$q$, 7, $q$Diberikan fungsi f(x) = x^3 - 6x^2 + 9x + 2 yang terdefinisi pada selang tertutup 0 <= x <= 4. Selisih antara nilai maksimum mutlak dan nilai minimum mutlak fungsi f pada selang tersebut adalah...$q$, $q$/diagrams/kalkulus-limit-garis-singgung.svg$q$, $q$MULTIPLE_CHOICE$q$, $q$Cari titik stasioner dari f'(x) = 0: f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3) = 0, sehingga diperoleh x = 1 dan x = 3 (keduanya berada di dalam [0, 4]). Evaluasi nilai fungsi pada titik stasioner beserta kedua ujung batas interval: f(0) = 2; f(1) = 1 - 6 + 9 + 2 = 6; f(3) = 27 - 54 + 27 + 2 = 2; dan f(4) = 64 - 96 + 36 + 2 = 6. Nilai maksimum mutlak adalah 6 dan minimum mutlak adalah 2, sehingga selisihnya 6 - 2 = 4.$q$, 1.7, 2, $q$2026-12-08 23:34:07.553$q$, $q$2026-12-08 23:34:07.553$q$, NULL),
(33, $q$a0f0ecf3-a604-41bc-99ff-94a38689b06e$q$, 7, $q$Nilai dari integral tentu int_{-2}^{2} (x^5 * cos(x) + 3x^2 + 2) dx adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Manfaatkan sifat simetri pada batas [-2, 2]. Suku pertama g(x) = x^5 * cos(x) merupakan fungsi GANJIL karena g(-x) = (-x)^5 * cos(-x) = -x^5 * cos(x) = -g(x), sehingga integralnya pada [-2, 2] bernilai 0. Suku sisanya h(x) = 3x^2 + 2 merupakan fungsi GENAP, sehingga integralnya menjadi 2 * int_{0}^{2} (3x^2 + 2) dx = 2 * [x^3 + 2x]_{0}^{2} = 2 * (8 + 4) = 24.$q$, 1.8, 3, $q$2026-12-08 23:34:07.570$q$, $q$2026-12-08 23:34:07.570$q$, NULL),
(34, $q$fcd52924-c41a-43fb-8c84-5b6067298cb4$q$, 7, $q$Sebuah bangun datar jajargenjang memiliki luas 14 cm^2. Bangun tersebut ditransformasikan oleh matriks A = [[4, 1], [5, 2]], kemudian dilanjutkan dengan dilatasi berpusat di titik asal O(0, 0) dengan faktor skala k = 2. Luas bayangan akhir jajargenjang tersebut adalah...$q$, $q$/diagrams/matriks-transformasi.svg$q$, $q$MULTIPLE_CHOICE$q$, $q$Hitung determinan matriks A: det(A) = (4)(2) - (1)(5) = 8 - 5 = 3. Matriks dilatasi faktor skala k = 2 adalah D = [[2, 0], [0, 2]] yang memiliki determinan det(D) = 2 * 2 = 4 (ingat faktor luas dilatasi adalah k^2 = 4, bukan k = 2!). Maka luas bayangan akhir = |det(D) * det(A)| * Luas_awal = 4 * 3 * 14 = 168 cm^2.$q$, 1.6, 4, $q$2026-12-08 23:34:07.602$q$, $q$2026-12-08 23:34:07.602$q$, NULL),
(35, $q$dc33f5e7-17da-48bd-9d8d-c03e69cd945c$q$, 7, $q$Suku banyak P(x) apabila dibagi oleh (x - 2) memberikan sisa 7, sedangkan apabila dibagi oleh (x + 1) memberikan sisa -2. Jika suku banyak P(x) dibagi oleh (x^2 - x - 2), maka sisa pembagiannya adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Faktorkan pembagi kuadrat: x^2 - x - 2 = (x - 2)(x + 1). Karena pembagi berderajat 2, misalkan sisa pembagian adalah S(x) = ax + b. Berdasarkan Teorema Sisa berlaku P(2) = S(2) = 2a + b = 7 dan P(-1) = S(-1) = -a + b = -2. Kurangkan kedua persamaan: 3a = 9 -> a = 3. Substitusikan a = 3 ke 2(3) + b = 7 -> b = 1. Jadi sisanya adalah 3x + 1.$q$, 1.6, 5, $q$2026-12-08 23:34:07.621$q$, $q$2026-12-08 23:34:07.621$q$, NULL),
(36, $q$2fc5d1cd-1234-406e-afe2-6f21a84250e3$q$, 8, $q$Balok A bermassa 5 kg berada pada bidang miring licin bersudut kemiringan 37 derajat terhadap horizontal (sin 37 derajat = 0,6) dan dihubungkan menggunakan tali ringan melalui katrol licin di puncak bidang miring ke Balok B bermassa 5 kg yang tergantung bebas vertikal (g = 10 m/s^2). Besar percepatan sistem dan tegangan tali penghubung kedua balok adalah...$q$, $q$/diagrams/fisika-diagram-benda-bebas.svg$q$, $q$MULTIPLE_CHOICE$q$, $q$Gaya berat Balok B menarik vertikal ke bawah sebesar w_B = 5 * 10 = 50 N, sedangkan komponen berat Balok A yang menahan sejajar bidang miring adalah w_A * sin 37 = 50 * 0,6 = 30 N. Karena 50 N > 30 N, Balok B bergerak turun dengan percepatan sistem a = (50 - 30) / (5 + 5) = 20 / 10 = 2,0 m/s^2. Tinjau Balok B: w_B - T = m_B * a -> 50 - T = 5(2,0) -> T = 40 N.$q$, 1.7, 1, $q$2026-12-08 23:34:07.656$q$, $q$2026-12-08 23:34:07.656$q$, NULL),
(37, $q$a1ef30b9-ec88-44f8-b904-a10a181235b1$q$, 8, $q$Sebuah proyektil bermassa 0,2 kg ditembakkan dari permukaan tanah datar dengan kelajuan awal 50 m/s pada sudut elevasi 53 derajat (sin 53 derajat = 0,8; cos 53 derajat = 0,6; g = 10 m/s^2). Gesekan udara diabaikan. Energi kinetik proyektil tepat ketika berada di titik tertinggi lintasannya adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Di titik tertinggi gerak parabola, hanya komponen kecepatan vertikal yang bernilai nol (v_y = 0), sedangkan komponen kecepatan mendatar tetap konstan sebesar v_x = v_0 * cos 53 = 50 * 0,6 = 30 m/s. Maka energi kinetik di puncak adalah EK = (1/2) * m * v_x^2 = (1/2) * 0,2 * (30)^2 = 0,1 * 900 = 90 joule.$q$, 1.6, 2, $q$2026-12-08 23:34:07.681$q$, $q$2026-12-08 23:34:07.681$q$, NULL),
(38, $q$27e5071e-c16f-4dbb-b61b-24d45e3d8f3c$q$, 8, $q$Dua bola biliar identik A dan B masing-masing bermassa 2 kg bergerak saling mendekati pada satu garis lurus licin. Bola A bergerak ke kanan dengan kelajuan 6 m/s, sedangkan Bola B bergerak ke kiri dengan kelajuan 4 m/s. Apabila terjadi tumbukan sentral lenting sempurna (e = 1), kecepatan Bola A dan Bola B sesaat setelah tumbukan adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Ambil arah kanan positif: v_A = +6 m/s dan v_B = -4 m/s. Kekekalan momentum dengan m_A = m_B = 2 kg memberikan v_A' + v_B' = 6 + (-4) = +2. Koefisien restitusi e = 1 memberikan -(v_A' - v_B') / (6 - (-4)) = 1 -> -v_A' + v_B' = 10. Jumlahkan kedua persamaan: 2*v_B' = 12 -> v_B' = +6 m/s (ke kanan) dan v_A' = -4 m/s (ke kiri). Sesuai sifat tumbukan lenting sempurna dua massa identik, kedua benda saling bertukar vektor kecepatannya.$q$, 1.7, 3, $q$2026-12-08 23:34:07.701$q$, $q$2026-12-08 23:34:07.701$q$, NULL),
(39, $q$aed66d47-02e3-4ee4-a863-828d00ef03cd$q$, 8, $q$Dua buah lampu pijar identik yang masing-masing bertuliskan spesifikasi pabrik "40 W / 200 V" disusun secara SERI, kemudian dihubungkan pada sumber tegangan 200 V. Besar daya listrik TOTAL yang diserap oleh kedua lampu tersebut adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Hambatan satu lampu berdasarkan spesifikasi pabriknya adalah R = V_spek^2 / P_spek = 200^2 / 40 = 40.000 / 40 = 1.000 ohm. Ketika dua lampu identik disusun seri, hambatan totalnya menjadi R_seri = 1.000 + 1.000 = 2.000 ohm. Dihubungkan ke sumber V = 200 V, daya total rangkaian adalah P_total = V^2 / R_seri = 40.000 / 2.000 = 20 watt (masing-masing lampu hanya menyerap 10 watt).$q$, 1.6, 4, $q$2026-12-08 23:34:07.724$q$, $q$2026-12-08 23:34:07.724$q$, NULL),
(40, $q$8856d7f5-3e48-430e-9e86-244c9afc660b$q$, 8, $q$Resistor R1 = 6 ohm dan R2 = 12 ohm dirangkai secara paralel, kemudian susunan paralel tersebut dihubungkan seri dengan resistor R3 = 4 ohm dan sumber tegangan DC ideal 24 V. Berapakah kuat arus listrik yang mengalir melewati resistor R1?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Hitung hambatan pengganti paralel: R_p = (6 * 12) / (6 + 12) = 72 / 18 = 4 ohm. Hambatan total rangkaian R_total = R_p + R3 = 4 + 4 = 8 ohm. Kuat arus utama dari sumber I_total = 24 V / 8 ohm = 3,0 A. Tegangan pada cabang paralel V_p = I_total * R_p = 3,0 * 4 = 12 V, sehingga arus yang melewati R1 adalah I1 = V_p / R1 = 12 V / 6 ohm = 2,0 A.$q$, 1.5, 5, $q$2026-12-08 23:34:07.739$q$, $q$2026-12-08 23:34:07.739$q$, NULL),
(41, $q$4678aed9-b6a1-4ce4-9467-be7dfb08d232$q$, 9, $q$Sebanyak 200 mL larutan amonia NH3 0,2 M (Kb = 1,0 * 10^(-5)) dicampurkan dengan 100 mL larutan asam klorida HCl 0,2 M. Nilai pH larutan campuran setelah reaksi mencapai kesetimbangan adalah...$q$, $q$/diagrams/kimia-tabel-mrs-buffer.svg$q$, $q$MULTIPLE_CHOICE$q$, $q$Hitung milimol mula-mula: n(NH3) = 200 * 0,2 = 40 mmol dan n(HCl) = 100 * 0,2 = 20 mmol. Pada reaksi NH3 + HCl -> NH4Cl, sebanyak 20 mmol HCl habis bereaksi, menyisakan 20 mmol basa lemah NH3 dan membentuk 20 mmol kation asam konjugasi NH4+. Campuran ini membentuk larutan penyangga basa dengan [OH-] = Kb * (n_basa_sisa / n_garam) = 10^(-5) * (20 / 20) = 10^(-5) M. Maka pOH = 5 dan pH = 14 - 5 = 9,0.$q$, 1.5, 1, $q$2026-12-08 23:34:07.797$q$, $q$2026-12-08 23:34:07.797$q$, NULL),
(42, $q$842a7e00-91d2-4bf0-919a-c88b8a3724c1$q$, 9, $q$Dari eksperimen penentuan laju reaksi 2 NO(g) + Br2(g) -> 2 NOBr(g) pada suhu tetap diperoleh data berikut:
- Percobaan 1: [NO] = 0,1 M ; [Br2] = 0,1 M ; laju awal = 4,0 * 10^(-3) M/s
- Percobaan 2: [NO] = 0,1 M ; [Br2] = 0,2 M ; laju awal = 8,0 * 10^(-3) M/s
- Percobaan 3: [NO] = 0,3 M ; [Br2] = 0,1 M ; laju awal = 3,6 * 10^(-2) M/s

Persamaan laju reaksi beserta orde reaksi totalnya adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Bandingkan Percobaan 1 dan 2 ([NO] tetap 0,1 M): saat [Br2] dinaikkan 2 kali lipat, laju naik 2 kali lipat (8/4 = 2), sehingga orde terhadap Br2 adalah 1. Bandingkan Percobaan 1 dan 3 ([Br2] tetap 0,1 M): saat [NO] dinaikkan 3 kali lipat, laju naik dari 4 * 10^(-3) menjadi 36 * 10^(-3) atau 9 kali lipat (3^m = 9 -> m = 2), sehingga orde terhadap NO adalah 2. Persamaan lajunya v = k[NO]^2[Br2] dengan orde total 2 + 1 = 3.$q$, 1.5, 2, $q$2026-12-08 23:34:07.819$q$, $q$2026-12-08 23:34:07.819$q$, NULL),
(43, $q$8c1f3c7c-666a-49a9-9fcb-b3e0fe26df17$q$, 9, $q$Arus listrik searah sebesar 9,65 ampere dialirkan ke dalam sel elektrolisis berisi larutan CuSO4 menggunakan elektroda grafit inert selama 1.000 detik. Jika Ar Cu = 63,5 dan tetapan Faraday 1 F = 96.500 C/mol, massa logam tembaga yang mengendap pada katoda adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Reaksi reduksi di katoda: Cu^(2+)(aq) + 2e- -> Cu(s) (melibatkan z = 2 mol elektron per mol Cu). Jumlah mol elektron yang mengalir adalah n_e = (I * t) / F = (9,65 A * 1.000 s) / 96.500 = 9.650 / 96.500 = 0,10 mol elektron. Maka mol endapan Cu = 0,10 / 2 = 0,05 mol, sehingga massa Cu = 0,05 mol * 63,5 g/mol = 3,175 gram.$q$, 1.6, 3, $q$2026-12-08 23:34:07.839$q$, $q$2026-12-08 23:34:07.839$q$, NULL),
(44, $q$407a3bb8-9c86-4501-b221-52f981dc9140$q$, 9, $q$Apabila tepat 2 molekul glukosa dioksidasi sempurna melalui jalur respirasi aerob di dalam sel eukariotik, berapakah jumlah molekul CO2 dan molekul NADH yang dihasilkan KHUSUS pada tahapan Siklus Krebs saja (tidak termasuk glikolisis dan dekarboksilasi oksidatif)?$q$, $q$/diagrams/biologi-respirasi-aerob.svg$q$, $q$MULTIPLE_CHOICE$q$, $q$Untuk setiap 1 molekul glukosa (2 asetil-KoA yang memasuki matriks mitokondria), tahapan Siklus Krebs menghasilkan 4 CO2, 6 NADH, 2 FADH2, dan 2 ATP. Karena substrat yang dioksidasi adalah 2 molekul glukosa, maka produk khusus tahapan Siklus Krebs dikalikan dua menjadi 8 molekul CO2 dan 12 molekul NADH.$q$, 1.6, 4, $q$2026-12-08 23:34:07.862$q$, $q$2026-12-08 23:34:07.862$q$, NULL),
(45, $q$ab5a0eb6-e748-4f78-a938-34f6402a6698$q$, 9, $q$Pada tanaman labu, alel bentuk buah bulat (B) dominan sempurna terhadap kisut (b), dan alel warna kulit kuning (K) dominan sempurna terhadap hijau (k), dengan kedua lokus gen berassortasi bebas. Jika tanaman labu bulat-kuning heterozigot ganda (BbKk) disilangkan uji (testcross) dengan tanaman labu kisut-hijau (bbkk) hingga menghasilkan 320 bibit tanaman, berapa jumlah bibit yang diharapkan berfenotipe bulat-hijau?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Pecah persilangan BbKk x bbkk menjadi dua persilangan monohibrid independen: dari Bb x bb peluang fenotipe bulat (Bb) adalah 1/2; dari Kk x kk peluang fenotipe hijau (kk) adalah 1/2. Peluang keturunan berfenotipe bulat-hijau (Bbkk) = (1/2) * (1/2) = 1/4. Maka dari 320 bibit, frekuensi harapannya adalah (1/4) * 320 = 80 bibit.$q$, 1.4, 5, $q$2026-12-08 23:34:07.882$q$, $q$2026-12-08 23:34:07.882$q$, NULL),
(46, $q$41f1a26f-66d9-40e8-8963-5474b0b2557a$q$, 10, $q$Fungsi permintaan suatu komoditas pertanian dinyatakan oleh Pd = 100 - 2Q dan fungsi penawarannya Ps = 20 + 2Q (P dalam ribuan rupiah dan Q dalam ton). Apabila pemerintah memberikan subsidi produksi sebesar Rp8.000 per kg/satuan setara (s = 8 dalam ribuan rupiah), maka kuantitas dan harga keseimbangan pasar setelah subsidi adalah...$q$, $q$/diagrams/ekonomi-kurva-pasar.svg$q$, $q$MULTIPLE_CHOICE$q$, $q$Subsidi sebesar s = 8 menggeser kurva penawaran ke kanan-bawah (menurunkan harga penawaran): Ps' = Ps - s = (20 + 2Q) - 8 = 12 + 2Q. Samakan Pd dengan Ps': 100 - 2Q = 12 + 2Q -> 88 = 4Q -> Q' = 22 satuan. Substitusikan Q' = 22 ke Pd: P' = 100 - 2(22) = 56 (Rp56.000).$q$, 1.5, 1, $q$2026-12-08 23:34:07.917$q$, $q$2026-12-08 23:34:07.917$q$, NULL),
(47, $q$d5d590c2-2096-4bc7-94f5-6bbe809ebe81$q$, 10, $q$Kenaikan tarif tiket kereta cepat antarkota dari Rp250.000 menjadi Rp300.000 menyebabkan penjualan tiket bus eksekutif pada koridor rute yang sama meningkat dari 1.000 tiket menjadi 1.300 tiket per hari. Nilai koefisien elastisitas silang (Ec) antara bus eksekutif dan kereta cepat beserta sifat hubungannya adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Persentase perubahan kuantitas tiket bus: %Delta Q_bus = ((1.300 - 1.000) / 1.000) * 100% = +30%. Persentase perubahan harga tiket kereta cepat: %Delta P_kereta = ((300.000 - 250.000) / 250.000) * 100% = +20%. Koefisien elastisitas silang Ec = (+30%) / (+20%) = +1,50. Karena Ec bernilai positif (> 0), kedua moda transportasi tersebut merupakan jasa yang saling bersubstitusi.$q$, 1.5, 2, $q$2026-12-08 23:34:07.937$q$, $q$2026-12-08 23:34:07.937$q$, NULL),
(48, $q$0d593227-e857-4ed5-baf1-acb6ac66f852$q$, 10, $q$Dalam suatu perekonomian tertutup diketahui fungsi konsumsi agregat masyarakat C = 200 + 0,75Y (dalam triliun rupiah). Apabila pemerintah menambah pengeluaran belanja infrastruktur (Delta G) sebesar Rp60 triliun tanpa mengubah pajak, pertambahan pendapatan nasional keseimbangan (Delta Y) yang dihasilkan efek pengganda adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Dari fungsi C = 200 + 0,75Y diperoleh hasrat konsumsi marginal MPC = 0,75. Angka pengganda belanja pemerintah adalah k_G = 1 / (1 - MPC) = 1 / (1 - 0,75) = 1 / 0,25 = 4. Maka pertambahan pendapatan nasional keseimbangan adalah Delta Y = k_G * Delta G = 4 * Rp60 triliun = Rp240 triliun.$q$, 1.6, 3, $q$2026-12-08 23:34:07.977$q$, $q$2026-12-08 23:34:07.977$q$, NULL),
(49, $q$81223253-a577-410b-8805-229d14e1c7c2$q$, 10, $q$Apabila Bank Sentral menaikkan suku bunga acuan domestik secara signifikan sementara suku bunga di luar negeri tetap sehingga investor global memindahkan modal portofolio untuk membeli obligasi berdenominasi rupiah, dampak langsung yang terjadi di pasar valuta asing adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Aliran modal asing masuk (capital inflow) untuk membeli aset berdenominasi rupiah mengharuskan investor menukarkan valuta asing (misalnya dolar AS) ke rupiah. Hal ini meningkatkan permintaan terhadap rupiah sekaligus menambah penawaran valas di pasar domestik, sehingga nilai tukar rupiah mengalami apresiasi (menguat) terhadap mata uang asing.$q$, 1.4, 4, $q$2026-12-08 23:34:08.003$q$, $q$2026-12-08 23:34:08.003$q$, NULL),
(50, $q$f930ebf3-05a4-4ac6-ab66-b1ae993a63be$q$, 10, $q$Pembukuan akhir tahun UD Nusantara mencatat data berikut: Persediaan barang dagang awal Rp35.000.000, Pembelian Rp120.000.000, Beban angkut pembelian Rp5.000.000, Retur pembelian Rp8.000.000, Potongan pembelian Rp2.000.000, Beban angkut penjualan Rp4.000.000, serta Persediaan barang dagang akhir Rp40.000.000. Besarnya Harga Pokok Penjualan (HPP) periode tersebut adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Perhatikan bahwa Beban angkut penjualan (Rp4.000.000) termasuk beban operasional penjualan, BUKAN komponen HPP! Hitung Pembelian Bersih = Pembelian + Beban angkut pembelian - Retur pembelian - Potongan pembelian = 120 + 5 - 8 - 2 = Rp115.000.000. Barang Tersedia untuk Dijual = Persediaan Awal + Pembelian Bersih = 35 + 115 = Rp150.000.000. Maka HPP = Rp150.000.000 - Rp40.000.000 = Rp110.000.000.$q$, 1.6, 5, $q$2026-12-08 23:34:08.032$q$, $q$2026-12-08 23:34:08.032$q$, NULL);
INSERT INTO "tryout_questions" ("id", "uuid", "subtest_id", "question_text", "image_url", "question_type", "explanation_text", "difficulty_weight", "order_index", "created_at", "updated_at", "deleted_at") VALUES
(51, $q$557592a0-9b14-4b07-98b0-92b0dfdf8b20$q$, 11, $q$Sebuah larik (array) memuat tepat N = 1.000.000 bilangan bulat unik yang telah terurut menaik. Pada kasus terburuk (worst case), berapa kali pemeriksaan elemen tengah MAKSIMUM yang dibutuhkan algoritma Binary Search standar untuk memastikan apakah sebuah nilai target X terdapat di dalam larik tersebut?$q$, $q$/diagrams/osn-binary-search.svg$q$, $q$MULTIPLE_CHOICE$q$, $q$Setiap pemeriksaan elemen tengah memangkas ukuran ruang pencarian menjadi paling banyak setengahnya. Karena 2^19 = 524.288 dan 2^20 = 1.048.576, maka untuk N = 1.000.000 berlaku floor(log2(1.000.000)) + 1 = 19 + 1 = 20 pemeriksaan maksimum pada kasus terburuk.$q$, 1.6, 1, $q$2026-12-08 23:34:08.090$q$, $q$2026-12-08 23:34:08.090$q$, NULL),
(52, $q$bbba6667-897f-4a79-a457-ba0d4a45fbb1$q$, 11, $q$Perhatikan fungsi rekursif dalam bahasa C++ berikut:
int f(int n) {
    if (n <= 1) return n;
    if (n % 2 == 0) return f(n / 2) + 2;
    return f(n - 1) + 1;
}
Berapakah nilai kembalian dari pemanggilan f(19)?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Telusuri dari bawah atau urai dari atas: f(19) = f(18) + 1; f(18) = f(9) + 2; f(9) = f(8) + 1; f(8) = f(4) + 2; f(4) = f(2) + 2; f(2) = f(1) + 2; dan kasus dasar f(1) = 1. Jumlahkan kembali dari kasus dasar: f(2) = 3 -> f(4) = 5 -> f(8) = 7 -> f(9) = 8 -> f(18) = 10 -> f(19) = 11.$q$, 1.7, 2, $q$2026-12-08 23:34:08.104$q$, $q$2026-12-08 23:34:08.104$q$, NULL),
(53, $q$5f08ba58-d97e-433e-8512-6932f7d06155$q$, 11, $q$Diberikan ekspresi bitwise XOR beruntun pada seluruh bilangan bulat dari 1 hingga 2026:
S = 1 ^ 2 ^ 3 ^ 4 ^ ... ^ 2026
Nilai desimal dari S adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Gunakan pola periodik XOR prefiks X(n) = 1 ^ 2 ^ ... ^ n yang berulang setiap kelipatan 4: jika n mod 4 == 0 maka X(n) = n; jika n mod 4 == 1 maka X(n) = 1; jika n mod 4 == 2 maka X(n) = n + 1; dan jika n mod 4 == 3 maka X(n) = 0. Karena 2026 = 4 * 506 + 2 (sisa bagi 4 adalah 2), maka nilai S = 2026 + 1 = 2027 (dapat pula dicek: X(2023) = 0, sehingga S = 2024 ^ 2025 ^ 2026 = 1 ^ 2026 = 2027).$q$, 1.9, 3, $q$2026-12-08 23:34:08.123$q$, $q$2026-12-08 23:34:08.123$q$, NULL),
(54, $q$21d05ea5-81a9-4db4-a990-e38988d43f9a$q$, 11, $q$Terdapat 6 pengajuan jadwal pemakaian ruang auditorium dengan interval waktu [mulai, selesai] sebagai berikut: (1, 4), (2, 6), (4, 7), (5, 9), (7, 10), dan (8, 11). Sebuah kegiatan baru boleh dimulai tepat pada waktu selesai kegiatan sebelumnya (mulai_baru >= selesai_lama). Berapa jumlah kegiatan MAKSIMUM yang dapat diterima tanpa bentrok jadwal?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Masalah Activity Selection diselesaikan secara optimal dengan algoritma Greedy: urutkan berdasarkan waktu SELESAI paling awal, lalu ambil kegiatan pertama yang kompatibel. Urutan selesai sudah terurut: ambil (1, 4) -> lewati (2, 6) karena 2 < 4 -> ambil (4, 7) karena 4 >= 4 -> lewati (5, 9) karena 5 < 7 -> ambil (7, 10) karena 7 >= 7 -> lewati (8, 11) karena 8 < 10. Diperoleh maksimum 3 kegiatan.$q$, 1.7, 4, $q$2026-12-08 23:34:08.143$q$, $q$2026-12-08 23:34:08.143$q$, NULL),
(55, $q$5f1a3868-f891-450a-af74-b888e7083749$q$, 11, $q$Sebuah mesin penukar koin menyediakan empat jenis pecahan koin bernilai {1, 6, 9, 11} dalam jumlah tak terbatas. Berapakah jumlah koin MINIMUM yang diperlukan untuk membentuk total nilai tepat 24?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Soal ini menunjukkan kegagalan algoritma Greedy naif pada sistem koin non-kanonik: jika selalu memilih koin terbesar 11, diperoleh 11 + 11 + 1 + 1 = 24 (4 koin). Dengan Dynamic Programming dp[x] = min(dp[x - c] + 1), kita cek apakah mungkin 2 koin: maksimum 2 koin adalah 11 + 11 = 22 < 24 (tidak mungkin). Untuk 3 koin, kombinasi 9 + 9 + 6 menghasilkan tepat 24! Maka jumlah minimumnya adalah 3 koin.$q$, 1.9, 5, $q$2026-12-08 23:34:08.162$q$, $q$2026-12-08 23:34:08.162$q$, NULL),
(56, $q$ae609a2c-003f-41f0-b8dc-47c32d35a83c$q$, 12, $q$Berapakah sisa pembagian bilangan berpangkat 2^100 apabila dibagi oleh 7?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Perhatikan pangkat kecil basis 2 dalam modulo 7: 2^1 === 2 (mod 7), 2^2 === 4 (mod 7), dan 2^3 = 8 === 1 (mod 7). Uraikan eksponen 100 = 3 * 33 + 1. Maka 2^100 = (2^3)^33 * 2^1 === 1^33 * 2 === 2 (mod 7). Jadi sisanya adalah 2.$q$, 1.6, 1, $q$2026-12-08 23:34:08.192$q$, $q$2026-12-08 23:34:08.192$q$, NULL),
(57, $q$ea24e0b8-35be-43fe-9f79-5a2a618a299e$q$, 12, $q$Banyaknya bilangan bulat dari 1 sampai dengan 300 (inklusif) yang habis dibagi 4 ATAU habis dibagi 6 adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Gunakan Prinsip Inklusi-Eksklusi |A u B| = |A| + |B| - |A n B|. Banyak kelipatan 4 adalah |A| = floor(300 / 4) = 75. Banyak kelipatan 6 adalah |B| = floor(300 / 6) = 50. Irisan A n B adalah kelipatan dari KPK(4, 6) = 12 (hati-hati: bukan 4 * 6 = 24!), yaitu |A n B| = floor(300 / 12) = 25. Maka |A u B| = 75 + 50 - 25 = 100 bilangan.$q$, 1.6, 2, $q$2026-12-08 23:34:08.209$q$, $q$2026-12-08 23:34:08.209$q$, NULL),
(58, $q$5cd069f6-7cf0-4781-b8de-cb00ee0cda9c$q$, 12, $q$Banyaknya pasangan terurut empat bilangan bulat POSITIF (a, b, c, d) dengan a >= 1, b >= 1, c >= 1, dan d >= 1 yang memenuhi persamaan a + b + c + d = 11 adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Berdasarkan metode Stars and Bars untuk solusi bilangan bulat positif x_1 + x_2 + ... + x_k = n (setiap variabel minimal 1), banyaknya pasangan terurut adalah C(n - 1, k - 1). Dengan n = 11 dan k = 4 diperoleh C(11 - 1, 4 - 1) = C(10, 3) = (10 * 9 * 8) / (3 * 2 * 1) = 120 pasangan.$q$, 1.7, 3, $q$2026-12-08 23:34:08.227$q$, $q$2026-12-08 23:34:08.227$q$, NULL),
(59, $q$8fbf439b-783d-4b78-9af4-d7440ca5d16a$q$, 12, $q$Di dalam sebuah kotak tertutup terdapat 50 kartu yang diberi nomor bilangan bulat berbeda dari 1 sampai dengan 50. Berapa banyak kartu MINIMUM yang harus diambil sekaligus tanpa melihat agar DIJAMIN selalu terdapat dua kartu di tangan yang jumlah nomornya tepat sama dengan 51?$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Kelompokkan seluruh 50 kartu ke dalam 25 pasang sarang merpati yang masing-masing berjumlah 51: {1, 50}, {2, 49}, {3, 48}, ..., hingga {25, 26}. Pada skenario terburuk, 25 pengambilan pertama mengambil tepat 1 kartu dari masing-masing ke-25 pasangan tersebut sehingga belum ada pasangan yang lengkap. Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), pengambilan kartu ke-26 pasti melengkapi salah satu dari 25 pasangan tersebut.$q$, 1.8, 4, $q$2026-12-08 23:34:08.255$q$, $q$2026-12-08 23:34:08.255$q$, NULL),
(60, $q$9e9e8986-7a2c-46ee-8776-91c53dfcb33e$q$, 12, $q$Banyaknya bilangan bulat positif pembagi (faktor positif) dari 3.600 yang merupakan bilangan GENAP adalah...$q$, NULL, $q$MULTIPLE_CHOICE$q$, $q$Uraikan faktorisasi prima dari 3.600 = 36 * 100 = (2^2 * 3^2) * (2^2 * 5^2) = 2^4 * 3^2 * 5^2. Setiap faktor positif berbentuk 2^a * 3^b * 5^c dengan 0 <= a <= 4, 0 <= b <= 2, dan 0 <= c <= 2. Agar faktor tersebut bernilai GENAP, eksponen a tidak boleh 0 sehingga pilihan a adalah {1, 2, 3, 4} (4 pilihan), pilihan b adalah {0, 1, 2} (3 pilihan), dan pilihan c adalah {0, 1, 2} (3 pilihan). Maka banyaknya pembagi positif genap adalah 4 * 3 * 3 = 36.$q$, 1.8, 5, $q$2026-12-08 23:34:08.269$q$, $q$2026-12-08 23:34:08.269$q$, NULL);
SELECT setval(pg_get_serial_sequence('"tryout_questions"','id'), (SELECT MAX(id) FROM "tryout_questions"));

-- tryout_options (300)
INSERT INTO "tryout_options" ("id", "uuid", "question_id", "option_label", "option_text", "image_url", "is_correct", "created_at", "updated_at", "deleted_at") VALUES
(1, $q$1cc9150c-50ec-4b48-85bc-f44db22ddd86$q$, 1, $q$A$q$, $q$Semua anggota ekstrakurikuler karya ilmiah di SMAN 4 wajib menyerahkan portofolio riset orisinal.$q$, NULL, false, $q$2026-12-08 23:34:06.733$q$, $q$2026-12-08 23:34:06.733$q$, NULL),
(2, $q$ebeae6c4-3a3e-4b56-8ab7-4dc6869a5dc1$q$, 1, $q$B$q$, $q$Sebagian anggota ekstrakurikuler karya ilmiah di SMAN 4 wajib menyerahkan portofolio riset orisinal.$q$, NULL, true, $q$2026-12-08 23:34:06.733$q$, $q$2026-12-08 23:34:06.733$q$, NULL),
(3, $q$c3bf1d03-8889-4d13-a250-00e39f76e82f$q$, 1, $q$C$q$, $q$Sebagian peserta yang menyerahkan portofolio riset tidak lolos seleksi tahap pertama.$q$, NULL, false, $q$2026-12-08 23:34:06.733$q$, $q$2026-12-08 23:34:06.733$q$, NULL),
(4, $q$fd6161d8-d316-4086-a1fe-91fbe5967f7d$q$, 1, $q$D$q$, $q$Tidak ada anggota ekstrakurikuler lain di SMAN 4 yang lolos seleksi tahap kedua.$q$, NULL, false, $q$2026-12-08 23:34:06.733$q$, $q$2026-12-08 23:34:06.733$q$, NULL),
(5, $q$29f2a386-a55f-4c6a-9f6a-ab8fcdd1c2b5$q$, 1, $q$E$q$, $q$Semua siswa yang menyerahkan portofolio riset berasal dari ekstrakurikuler karya ilmiah.$q$, NULL, false, $q$2026-12-08 23:34:06.733$q$, $q$2026-12-08 23:34:06.733$q$, NULL),
(6, $q$919e2557-6b00-4f47-a6ee-9d54f9ef8458$q$, 2, $q$A$q$, $q$Kelembapan gudang tidak melebihi batas aman dan karung telah dilapisi plastik kedap udara.$q$, NULL, false, $q$2026-12-08 23:34:06.766$q$, $q$2026-12-08 23:34:06.766$q$, NULL),
(7, $q$7e2af8ab-8c25-4abc-9736-f2292defc349$q$, 2, $q$B$q$, $q$Kelembapan gudang melebihi batas aman, tetapi biji kopi sudah disangrai terlebih dahulu.$q$, NULL, false, $q$2026-12-08 23:34:06.766$q$, $q$2026-12-08 23:34:06.766$q$, NULL),
(8, $q$295ad49b-c293-4cc1-8090-973e8cbfe82c$q$, 2, $q$C$q$, $q$Kelembapan gudang tidak melebihi batas aman atau karung telah dilapisi plastik kedap udara.$q$, NULL, true, $q$2026-12-08 23:34:06.766$q$, $q$2026-12-08 23:34:06.766$q$, NULL),
(9, $q$46f4768c-e3eb-4b5e-b17c-a2fb3cdcaae4$q$, 2, $q$D$q$, $q$Jika karung dilapisi plastik kedap udara, maka kelembapan gudang pasti rendah.$q$, NULL, false, $q$2026-12-08 23:34:06.766$q$, $q$2026-12-08 23:34:06.766$q$, NULL),
(10, $q$b61deefb-e45d-4721-a8e5-f06942e2046f$q$, 2, $q$E$q$, $q$Tidak dapat ditarik simpulan karena suhu gudang tidak disebutkan.$q$, NULL, false, $q$2026-12-08 23:34:06.766$q$, $q$2026-12-08 23:34:06.766$q$, NULL),
(11, $q$e33bd9f4-d316-4352-904d-1fa9ae88ec64$q$, 3, $q$A$q$, $q$Biaya pemeliharaan tahunan kamera tilang elektronik cukup tinggi bagi anggaran kota.$q$, NULL, false, $q$2026-12-08 23:34:06.792$q$, $q$2026-12-08 23:34:06.792$q$, NULL),
(12, $q$ec0ca28e-52e1-418b-930c-0016f5e46dc8$q$, 3, $q$B$q$, $q$Sebagian pengendara sepeda motor mengaku lebih berhati-hati saat mendekati garis henti.$q$, NULL, false, $q$2026-12-08 23:34:06.792$q$, $q$2026-12-08 23:34:06.792$q$, NULL),
(13, $q$49b97034-e94b-47fb-87f1-7c4311c4d75a$q$, 3, $q$C$q$, $q$Dua kota tetangga juga berencana memasang kamera serupa pada tahun anggaran mendatang.$q$, NULL, false, $q$2026-12-08 23:34:06.792$q$, $q$2026-12-08 23:34:06.792$q$, NULL),
(14, $q$07f46368-5ab6-4c0c-b506-c4e2c11e6b7f$q$, 3, $q$D$q$, $q$Tepat tiga bulan lalu, seluruh arus truk logistik dialihkan dari persimpangan tersebut ke jalan tol lingkar luar yang baru beroperasi.$q$, NULL, true, $q$2026-12-08 23:34:06.792$q$, $q$2026-12-08 23:34:06.792$q$, NULL),
(15, $q$d5764773-6e6d-45f2-a118-aff01323a171$q$, 3, $q$E$q$, $q$Kamera tilang elektronik tersebut mampu merekam pelat nomor kendaraan pada malam hari.$q$, NULL, false, $q$2026-12-08 23:34:06.792$q$, $q$2026-12-08 23:34:06.792$q$, NULL),
(16, $q$f9a2b555-d124-4651-b327-35e0f1b07af1$q$, 4, $q$A$q$, $q$58$q$, NULL, false, $q$2026-12-08 23:34:06.816$q$, $q$2026-12-08 23:34:06.816$q$, NULL),
(17, $q$15977f49-0d5a-46eb-ad51-c3b481a7c149$q$, 4, $q$B$q$, $q$68$q$, NULL, false, $q$2026-12-08 23:34:06.816$q$, $q$2026-12-08 23:34:06.816$q$, NULL),
(18, $q$4aa13892-f17c-4d63-a043-c5bbb7b0c7f0$q$, 4, $q$C$q$, $q$72$q$, NULL, false, $q$2026-12-08 23:34:06.816$q$, $q$2026-12-08 23:34:06.816$q$, NULL),
(19, $q$02159a1d-73fa-49db-a3a4-dc3a4c3fd1f2$q$, 4, $q$D$q$, $q$74$q$, NULL, true, $q$2026-12-08 23:34:06.816$q$, $q$2026-12-08 23:34:06.816$q$, NULL),
(20, $q$9d9bafab-27b5-4ede-9027-5c9608563e54$q$, 4, $q$E$q$, $q$78$q$, NULL, false, $q$2026-12-08 23:34:06.816$q$, $q$2026-12-08 23:34:06.816$q$, NULL),
(21, $q$b911e023-9737-4695-b623-1e53ce5723c6$q$, 5, $q$A$q$, $q$24 kg$q$, NULL, false, $q$2026-12-08 23:34:06.847$q$, $q$2026-12-08 23:34:06.847$q$, NULL),
(22, $q$e8698a85-f23e-46b4-8a9b-5103554345bb$q$, 5, $q$B$q$, $q$32 kg$q$, NULL, true, $q$2026-12-08 23:34:06.847$q$, $q$2026-12-08 23:34:06.847$q$, NULL),
(23, $q$b2f62c83-961b-4f5c-baaa-4be21238d591$q$, 5, $q$C$q$, $q$38 kg$q$, NULL, false, $q$2026-12-08 23:34:06.847$q$, $q$2026-12-08 23:34:06.847$q$, NULL),
(24, $q$6f986f61-c7c4-4635-9f8f-e4ecc0790dbd$q$, 5, $q$D$q$, $q$40 kg$q$, NULL, false, $q$2026-12-08 23:34:06.847$q$, $q$2026-12-08 23:34:06.847$q$, NULL),
(25, $q$d4baee21-4516-4cb6-a1f2-7be5c544e99d$q$, 5, $q$E$q$, $q$48 kg$q$, NULL, false, $q$2026-12-08 23:34:06.847$q$, $q$2026-12-08 23:34:06.847$q$, NULL),
(26, $q$a4562031-4e9a-4e45-965d-a6e1570d3645$q$, 6, $q$A$q$, $q$26$q$, NULL, false, $q$2026-12-08 23:34:06.891$q$, $q$2026-12-08 23:34:06.891$q$, NULL),
(27, $q$62707296-0fd8-4258-a1ca-8e9bc265b400$q$, 6, $q$B$q$, $q$29$q$, NULL, false, $q$2026-12-08 23:34:06.891$q$, $q$2026-12-08 23:34:06.891$q$, NULL),
(28, $q$38a5d79c-817c-47a4-8473-9ae69410fe4f$q$, 6, $q$C$q$, $q$34$q$, NULL, true, $q$2026-12-08 23:34:06.891$q$, $q$2026-12-08 23:34:06.891$q$, NULL),
(29, $q$11e1c75b-7cea-484d-b440-54b360e4b9bd$q$, 6, $q$D$q$, $q$38$q$, NULL, false, $q$2026-12-08 23:34:06.891$q$, $q$2026-12-08 23:34:06.891$q$, NULL),
(30, $q$b72dfab2-1441-49be-bf5c-506dce0c1046$q$, 6, $q$E$q$, $q$41$q$, NULL, false, $q$2026-12-08 23:34:06.891$q$, $q$2026-12-08 23:34:06.891$q$, NULL),
(31, $q$4bc96860-e5dd-4407-9f81-4d9d3c9ec2fd$q$, 7, $q$A$q$, $q$13$q$, NULL, false, $q$2026-12-08 23:34:06.916$q$, $q$2026-12-08 23:34:06.916$q$, NULL),
(32, $q$a2a2ef0e-8940-4830-a787-314cdb130b60$q$, 7, $q$B$q$, $q$19$q$, NULL, false, $q$2026-12-08 23:34:06.916$q$, $q$2026-12-08 23:34:06.916$q$, NULL),
(33, $q$0d6fe3f8-7b6f-41a2-a3da-cc145255e08f$q$, 7, $q$C$q$, $q$22$q$, NULL, false, $q$2026-12-08 23:34:06.916$q$, $q$2026-12-08 23:34:06.916$q$, NULL),
(34, $q$43a9685d-9b7a-4d29-af6f-d240ec046232$q$, 7, $q$D$q$, $q$25$q$, NULL, true, $q$2026-12-08 23:34:06.916$q$, $q$2026-12-08 23:34:06.916$q$, NULL),
(35, $q$ac5e8c41-bb44-41fb-9783-8593acf4964c$q$, 7, $q$E$q$, $q$28$q$, NULL, false, $q$2026-12-08 23:34:06.916$q$, $q$2026-12-08 23:34:06.916$q$, NULL),
(36, $q$3037fab6-85f4-4d1d-b947-e2d06665f2a7$q$, 8, $q$A$q$, $q$27 cm^2$q$, NULL, false, $q$2026-12-08 23:34:06.938$q$, $q$2026-12-08 23:34:06.938$q$, NULL),
(37, $q$6a9e7891-b1d4-4002-aa97-22b7407d6da7$q$, 8, $q$B$q$, $q$30 cm^2$q$, NULL, true, $q$2026-12-08 23:34:06.938$q$, $q$2026-12-08 23:34:06.938$q$, NULL),
(38, $q$77c30a9e-f5d8-4fed-bfee-26c6dd3b9d53$q$, 8, $q$C$q$, $q$36 cm^2$q$, NULL, false, $q$2026-12-08 23:34:06.938$q$, $q$2026-12-08 23:34:06.938$q$, NULL),
(39, $q$a3b2588b-ea7a-41c0-928b-dd8c7b2dd11a$q$, 8, $q$D$q$, $q$42 cm^2$q$, NULL, false, $q$2026-12-08 23:34:06.938$q$, $q$2026-12-08 23:34:06.938$q$, NULL),
(40, $q$d062063f-d4d1-434a-ae67-c1fc408e44e7$q$, 8, $q$E$q$, $q$54 cm^2$q$, NULL, false, $q$2026-12-08 23:34:06.938$q$, $q$2026-12-08 23:34:06.938$q$, NULL),
(41, $q$acd392df-9e82-403e-b6f6-2b06eab99935$q$, 9, $q$A$q$, $q$Kuantitas P lebih besar daripada Q.$q$, NULL, false, $q$2026-12-08 23:34:06.967$q$, $q$2026-12-08 23:34:06.967$q$, NULL),
(42, $q$9201a290-2ca0-4042-981f-2a9709b25314$q$, 9, $q$B$q$, $q$Kuantitas Q lebih besar daripada P.$q$, NULL, false, $q$2026-12-08 23:34:06.967$q$, $q$2026-12-08 23:34:06.967$q$, NULL),
(43, $q$aa9eae38-539b-42c3-b6e1-de215718ef72$q$, 9, $q$C$q$, $q$Kuantitas P sama dengan Q.$q$, NULL, false, $q$2026-12-08 23:34:06.967$q$, $q$2026-12-08 23:34:06.967$q$, NULL),
(44, $q$81c30d4d-8de6-4acd-8937-f481bfc07d27$q$, 9, $q$D$q$, $q$P + Q selalu bernilai negatif.$q$, NULL, false, $q$2026-12-08 23:34:06.967$q$, $q$2026-12-08 23:34:06.967$q$, NULL),
(45, $q$ab8c98c8-3a59-412f-908d-c3e0a71d504d$q$, 9, $q$E$q$, $q$Informasi yang diberikan tidak cukup untuk memutuskan hubungan tunggal antara P dan Q.$q$, NULL, true, $q$2026-12-08 23:34:06.967$q$, $q$2026-12-08 23:34:06.967$q$, NULL),
(46, $q$586cac19-877e-4ade-9a21-2ef942fb8c0e$q$, 10, $q$A$q$, $q$Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.$q$, NULL, false, $q$2026-12-08 23:34:06.988$q$, $q$2026-12-08 23:34:06.988$q$, NULL),
(47, $q$ddf19422-5ba1-46d2-aea3-2fdf280e4194$q$, 10, $q$B$q$, $q$Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.$q$, NULL, false, $q$2026-12-08 23:34:06.988$q$, $q$2026-12-08 23:34:06.988$q$, NULL),
(48, $q$c3a6b2cb-f451-4328-9923-18fa7abb3663$q$, 10, $q$C$q$, $q$DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan saja tidak cukup.$q$, NULL, true, $q$2026-12-08 23:34:06.988$q$, $q$2026-12-08 23:34:06.988$q$, NULL),
(49, $q$1943828e-9edc-462f-8f54-ab4de6fa89e7$q$, 10, $q$D$q$, $q$Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.$q$, NULL, false, $q$2026-12-08 23:34:06.988$q$, $q$2026-12-08 23:34:06.988$q$, NULL),
(50, $q$a802728f-0975-42ec-991a-294fc53ed0a3$q$, 10, $q$E$q$, $q$Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.$q$, NULL, false, $q$2026-12-08 23:34:06.988$q$, $q$2026-12-08 23:34:06.988$q$, NULL);
INSERT INTO "tryout_options" ("id", "uuid", "question_id", "option_label", "option_text", "image_url", "is_correct", "created_at", "updated_at", "deleted_at") VALUES
(51, $q$9e317e55-0892-4f1c-979f-702b47690b01$q$, 11, $q$A$q$, $q$Perbedaan anatomi batang pohon hutan hujan daratan dengan akar napas hutan mangrove.$q$, NULL, false, $q$2026-12-08 23:34:07.042$q$, $q$2026-12-08 23:34:07.042$q$, NULL),
(52, $q$399a6ae0-d2df-455f-9e3d-c2744d1f2eba$q$, 11, $q$B$q$, $q$Mekanisme penyimpanan karbon biru di sedimen anaerob mangrove dan risiko pelepasannya saat lahan dialihfungsikan.$q$, NULL, true, $q$2026-12-08 23:34:07.042$q$, $q$2026-12-08 23:34:07.042$q$, NULL),
(53, $q$3b6fc18c-980b-4327-b43a-227d9c89c815$q$, 11, $q$C$q$, $q$Keuntungan ekonomi budi daya tambak intensif di wilayah pesisir kepulauan Indonesia.$q$, NULL, false, $q$2026-12-08 23:34:07.042$q$, $q$2026-12-08 23:34:07.042$q$, NULL),
(54, $q$7c81b7a9-b87a-4de0-8b5e-30d9abc8f390$q$, 11, $q$D$q$, $q$Ketidakmampuan hutan hujan daratan dalam menyerap emisi gas rumah kaca industri.$q$, NULL, false, $q$2026-12-08 23:34:07.042$q$, $q$2026-12-08 23:34:07.042$q$, NULL),
(55, $q$0e7eccd2-82ae-48da-9ba3-e7d1f46c1666$q$, 11, $q$E$q$, $q$Klasifikasi spesies bakteri pengurai yang hidup di perairan payau tropis.$q$, NULL, false, $q$2026-12-08 23:34:07.042$q$, $q$2026-12-08 23:34:07.042$q$, NULL),
(56, $q$cafea817-d142-436b-8a27-88ddd4924ce0$q$, 12, $q$A$q$, $q$Hutan hujan daratan tidak perlu dilindungi karena kapasitas simpan karbonnya nol.$q$, NULL, false, $q$2026-12-08 23:34:07.059$q$, $q$2026-12-08 23:34:07.059$q$, NULL),
(57, $q$97e237a0-ca20-449a-9c7b-7781386e4319$q$, 12, $q$B$q$, $q$Seluruh tambak perikanan di Indonesia wajib ditutup tanpa terkecuali.$q$, NULL, false, $q$2026-12-08 23:34:07.059$q$, $q$2026-12-08 23:34:07.059$q$, NULL),
(58, $q$7469eff6-da73-485f-b3b8-f21d6381a4c6$q$, 12, $q$C$q$, $q$Perlindungan hidrologi lumpur sedimen mangrove sangat menentukan keberhasilan pencegahan pelepasan emisi karbon biru.$q$, NULL, true, $q$2026-12-08 23:34:07.059$q$, $q$2026-12-08 23:34:07.059$q$, NULL),
(59, $q$bbbd3073-9d61-4fe2-8e1c-7478482cf218$q$, 12, $q$D$q$, $q$Mikroba di sedimen mangrove bekerja jauh lebih cepat ketika kadar oksigen di lumpur mendekati nol.$q$, NULL, false, $q$2026-12-08 23:34:07.059$q$, $q$2026-12-08 23:34:07.059$q$, NULL),
(60, $q$a0b03347-6eb8-46ce-848b-91da9663f8d9$q$, 12, $q$E$q$, $q$Penanaman bibit mangrove di tanah kering dataran tinggi akan mengunci karbon lebih banyak daripada di pesisir.$q$, NULL, false, $q$2026-12-08 23:34:07.059$q$, $q$2026-12-08 23:34:07.059$q$, NULL),
(61, $q$0755b59c-5929-4c95-abdb-bb10f62daf87$q$, 13, $q$A$q$, $q$Harga kacamata pelindung radiasi layar semakin terjangkau oleh pekerja lepas.$q$, NULL, false, $q$2026-12-08 23:34:07.081$q$, $q$2026-12-08 23:34:07.081$q$, NULL),
(62, $q$d287a20e-3409-437e-80c6-3df343f59e02$q$, 13, $q$B$q$, $q$Kedua kelompok diuji pada kecerahan layar dan kelembapan ruang yang identik, serta sensor rekam mata membuktikan laju kedipan meningkat dua kali lipat selama jeda 20 detik.$q$, NULL, true, $q$2026-12-08 23:34:07.081$q$, $q$2026-12-08 23:34:07.081$q$, NULL),
(63, $q$34cd7f55-d7f0-4a2a-8bd1-a0f3fd1cb2b4$q$, 13, $q$C$q$, $q$Sebagian pekerja desain grafis lebih menyukai layar monitor berukuran di atas 27 inci.$q$, NULL, false, $q$2026-12-08 23:34:07.081$q$, $q$2026-12-08 23:34:07.081$q$, NULL),
(64, $q$2e1ff964-5b6f-45a8-9ab9-dbd84ec98d45$q$, 13, $q$D$q$, $q$Kelompok yang menerapkan jeda 20-20-20 ternyata juga rutin memakai obat tetes mata buatan setiap jam.$q$, NULL, false, $q$2026-12-08 23:34:07.081$q$, $q$2026-12-08 23:34:07.081$q$, NULL),
(65, $q$c37cb550-6fa4-4e3d-941c-1eb6e92d3651$q$, 13, $q$E$q$, $q$Aturan 20-20-20 pertama kali diperkenalkan oleh dokter spesialis mata pada akhir dekade 1990-an.$q$, NULL, false, $q$2026-12-08 23:34:07.081$q$, $q$2026-12-08 23:34:07.081$q$, NULL),
(66, $q$9ddca5c8-1859-43d8-81aa-64ead5df9407$q$, 14, $q$A$q$, $q$Teks 2 membantah klaim kandungan gizi bebas gluten yang dikemukakan pada Teks 1.$q$, NULL, false, $q$2026-12-08 23:34:07.102$q$, $q$2026-12-08 23:34:07.102$q$, NULL),
(67, $q$a0f59800-69e0-4c91-aa06-34cab596e698$q$, 14, $q$B$q$, $q$Teks 1 memaparkan potensi keunggulan sorgum, sedangkan Teks 2 menguraikan kendala pengolahan pascapanen dalam adopsinya.$q$, NULL, true, $q$2026-12-08 23:34:07.102$q$, $q$2026-12-08 23:34:07.102$q$, NULL),
(68, $q$6bf35ce3-4f5f-4dc2-8d1b-421c45a14d73$q$, 14, $q$C$q$, $q$Teks 1 menyajikan dampak negatif penanaman sorgum, sedangkan Teks 2 memberikan solusi rekayasa genetika.$q$, NULL, false, $q$2026-12-08 23:34:07.102$q$, $q$2026-12-08 23:34:07.102$q$, NULL),
(69, $q$170343bf-4005-43d9-a2a5-52b4e265ef2b$q$, 14, $q$D$q$, $q$Kedua teks menyimpulkan bahwa sorgum tidak mungkin dikonsumsi oleh masyarakat perkotaan.$q$, NULL, false, $q$2026-12-08 23:34:07.102$q$, $q$2026-12-08 23:34:07.102$q$, NULL),
(70, $q$73335497-9250-49b2-be68-6010a4581d16$q$, 14, $q$E$q$, $q$Teks 2 merupakan rincian tata cara budi daya perakaran sorgum yang disinggung pada Teks 1.$q$, NULL, false, $q$2026-12-08 23:34:07.102$q$, $q$2026-12-08 23:34:07.102$q$, NULL),
(71, $q$3ec0acaa-df57-439c-b8ac-717e3445aeb3$q$, 15, $q$A$q$, $q$Produksi listrik panas bumi dalam satuan GWh pada tahun 2025 lebih rendah daripada tahun 2024.$q$, NULL, false, $q$2026-12-08 23:34:07.118$q$, $q$2026-12-08 23:34:07.118$q$, NULL),
(72, $q$a61e66fd-1659-40b8-bad8-6dc779248612$q$, 15, $q$B$q$, $q$Produksi listrik termal fosil dalam satuan GWh menurun sebesar 5 persen pada tahun 2025.$q$, NULL, false, $q$2026-12-08 23:34:07.118$q$, $q$2026-12-08 23:34:07.118$q$, NULL),
(73, $q$9c5dc561-992c-42ae-9c2d-18108c97eeca$q$, 15, $q$C$q$, $q$Output listrik panas bumi tahun 2025 bertambah 100 GWh dibandingkan tahun 2024 meskipun pangsa persentasenya turun.$q$, NULL, true, $q$2026-12-08 23:34:07.118$q$, $q$2026-12-08 23:34:07.118$q$, NULL),
(74, $q$62b8c492-a452-460e-b00a-b44a7c55f198$q$, 15, $q$D$q$, $q$Pada tahun 2024, lebih dari dua pertiga listrik Provinsi Z berasal dari pembangkit termal fosil.$q$, NULL, false, $q$2026-12-08 23:34:07.118$q$, $q$2026-12-08 23:34:07.118$q$, NULL),
(75, $q$221b05cb-5c06-4302-8b61-6b8ae0f978da$q$, 15, $q$E$q$, $q$Kenaikan absolut produksi listrik tenaga air dari 2024 ke 2025 kurang dari 400 GWh.$q$, NULL, false, $q$2026-12-08 23:34:07.118$q$, $q$2026-12-08 23:34:07.118$q$, NULL),
(76, $q$fb66998c-0652-4488-bf98-3c89ec185ec3$q$, 16, $q$A$q$, $q$Skeptical and dismissive of their environmental impact.$q$, NULL, false, $q$2026-12-08 23:34:07.144$q$, $q$2026-12-08 23:34:07.144$q$, NULL),
(77, $q$036120ce-788a-4baf-884e-bdece21dabde$q$, 16, $q$B$q$, $q$Balanced and supportive of their practical ecological benefits.$q$, NULL, true, $q$2026-12-08 23:34:07.144$q$, $q$2026-12-08 23:34:07.144$q$, NULL),
(78, $q$4ef0215f-5f24-4558-9d62-917ecf4d270a$q$, 16, $q$C$q$, $q$Indifferent toward metropolitan food distribution challenges.$q$, NULL, false, $q$2026-12-08 23:34:07.144$q$, $q$2026-12-08 23:34:07.144$q$, NULL),
(79, $q$2735ae4c-db2e-409d-9368-39b0c059e541$q$, 16, $q$D$q$, $q$Hostile toward traditional rural farming communities.$q$, NULL, false, $q$2026-12-08 23:34:07.144$q$, $q$2026-12-08 23:34:07.144$q$, NULL),
(80, $q$d3cb5177-c420-4c7d-ba17-2c50fdcadb8d$q$, 16, $q$E$q$, $q$Uncritically convinced that rooftop farms will eliminate rural agriculture.$q$, NULL, false, $q$2026-12-08 23:34:07.144$q$, $q$2026-12-08 23:34:07.144$q$, NULL),
(81, $q$e6160c87-8473-47dc-b8c2-a706f1381bfd$q$, 17, $q$A$q$, $q$resistant$q$, NULL, false, $q$2026-12-08 23:34:07.161$q$, $q$2026-12-08 23:34:07.161$q$, NULL),
(82, $q$636c81ac-3cd9-44e2-ab76-e7c666257661$q$, 17, $q$B$q$, $q$indifferent$q$, NULL, false, $q$2026-12-08 23:34:07.161$q$, $q$2026-12-08 23:34:07.161$q$, NULL),
(83, $q$078fc0d6-9ed2-42bc-be69-00ea2000356e$q$, 17, $q$C$q$, $q$vulnerable$q$, NULL, true, $q$2026-12-08 23:34:07.161$q$, $q$2026-12-08 23:34:07.161$q$, NULL),
(84, $q$c6be1041-c4a2-4a0d-978a-ad2a3f70d814$q$, 17, $q$D$q$, $q$accustomed$q$, NULL, false, $q$2026-12-08 23:34:07.161$q$, $q$2026-12-08 23:34:07.161$q$, NULL),
(85, $q$8d60de66-a3d6-4dfb-974e-dd7eae64b8e1$q$, 17, $q$E$q$, $q$deliberate$q$, NULL, false, $q$2026-12-08 23:34:07.161$q$, $q$2026-12-08 23:34:07.161$q$, NULL),
(86, $q$0ec10b5d-b91d-44c8-a7e8-d74fcb257941$q$, 18, $q$A$q$, $q$Giant tube worms swim to the ocean surface nightly to absorb solar radiation.$q$, NULL, false, $q$2026-12-08 23:34:07.180$q$, $q$2026-12-08 23:34:07.180$q$, NULL),
(87, $q$270b39cc-fbba-4ceb-b4ac-616bad190a44$q$, 18, $q$B$q$, $q$Primary organic production in nature is not exclusively reliant on solar photosynthesis.$q$, NULL, true, $q$2026-12-08 23:34:07.180$q$, $q$2026-12-08 23:34:07.180$q$, NULL),
(88, $q$871c53a4-3f4d-4352-975b-46c7f7274f29$q$, 18, $q$C$q$, $q$Photosynthetic algae were completely extinct prior to the late 1970s.$q$, NULL, false, $q$2026-12-08 23:34:07.180$q$, $q$2026-12-08 23:34:07.180$q$, NULL),
(89, $q$3d9a2c4b-ee6a-4d65-9ca2-42252dc20d8d$q$, 18, $q$D$q$, $q$Hydrothermal vents are found only in shallow coastal coral reefs.$q$, NULL, false, $q$2026-12-08 23:34:07.180$q$, $q$2026-12-08 23:34:07.180$q$, NULL),
(90, $q$d97d817f-276c-474a-9bd5-6fdc5ff94004$q$, 18, $q$E$q$, $q$Hydrogen sulfide is toxic to all microorganisms living on the ocean floor.$q$, NULL, false, $q$2026-12-08 23:34:07.180$q$, $q$2026-12-08 23:34:07.180$q$, NULL),
(91, $q$58dc7d4b-4b9c-46ce-afbd-232c95eaaef7$q$, 19, $q$A$q$, $q$She agrees with Omar that tablets should be prohibited in all high school chemistry classes.$q$, NULL, false, $q$2026-12-08 23:34:07.199$q$, $q$2026-12-08 23:34:07.199$q$, NULL),
(92, $q$14c49484-84c0-425e-bd90-46e6ca6cb7ba$q$, 19, $q$B$q$, $q$She argues that verbatim typing produces stronger memory retention than paraphrasing.$q$, NULL, false, $q$2026-12-08 23:34:07.199$q$, $q$2026-12-08 23:34:07.199$q$, NULL),
(93, $q$530dff48-ffc9-449b-871c-963295241b95$q$, 19, $q$C$q$, $q$She bridges both views by emphasizing active summarization methods within digital tools.$q$, NULL, true, $q$2026-12-08 23:34:07.199$q$, $q$2026-12-08 23:34:07.199$q$, NULL),
(94, $q$3e9f6036-2197-426e-922b-8c9102a9a3ed$q$, 19, $q$D$q$, $q$She dismisses Maya's exam preparation habits as disorganized and ineffective.$q$, NULL, false, $q$2026-12-08 23:34:07.199$q$, $q$2026-12-08 23:34:07.199$q$, NULL),
(95, $q$34d8cd82-b4b1-4b15-b6d0-799b92331c5c$q$, 19, $q$E$q$, $q$She claims that chemistry formulas cannot be recorded using paper notebooks.$q$, NULL, false, $q$2026-12-08 23:34:07.199$q$, $q$2026-12-08 23:34:07.199$q$, NULL),
(96, $q$7d6edddb-b8bb-4b0c-bbac-d41308fe2a8f$q$, 20, $q$A$q$, $q$Passage B provides historical background on how polystyrene foam was invented in Passage A.$q$, NULL, false, $q$2026-12-08 23:34:07.213$q$, $q$2026-12-08 23:34:07.213$q$, NULL),
(97, $q$85f1473c-7ed6-4808-a2a0-303eff90ae94$q$, 20, $q$B$q$, $q$Passage A introduces the manufacturing and environmental benefits of mycelium packaging, while Passage B highlights a practical durability limitation in humid climates.$q$, NULL, true, $q$2026-12-08 23:34:07.213$q$, $q$2026-12-08 23:34:07.213$q$, NULL),
(98, $q$e6dac760-40e8-4f04-a1db-d4ad9faebf9a$q$, 20, $q$C$q$, $q$Passage B proves that mycelium blocks take centuries to decompose in garden soil.$q$, NULL, false, $q$2026-12-08 23:34:07.213$q$, $q$2026-12-08 23:34:07.213$q$, NULL),
(99, $q$451cf655-3d77-4d09-b5f4-b703d76649eb$q$, 20, $q$D$q$, $q$Both passages conclude that petroleum plastics are more biodegradable than fungal materials.$q$, NULL, false, $q$2026-12-08 23:34:07.213$q$, $q$2026-12-08 23:34:07.213$q$, NULL),
(100, $q$5d1dedc3-d897-45db-b159-f357adae2f34$q$, 20, $q$E$q$, $q$Passage A criticizes agricultural waste recycling, whereas Passage B advocates banning plant-wax coatings.$q$, NULL, false, $q$2026-12-08 23:34:07.213$q$, $q$2026-12-08 23:34:07.213$q$, NULL);
INSERT INTO "tryout_options" ("id", "uuid", "question_id", "option_label", "option_text", "image_url", "is_correct", "created_at", "updated_at", "deleted_at") VALUES
(101, $q$020b42b9-22d3-4488-82b9-6b40584fef5c$q$, 21, $q$A$q$, $q$Kerjasama antar provinsi di Pulau Kalimantan diperkuat melalui pembangunan jaringan kereta barang.$q$, NULL, false, $q$2026-12-08 23:34:07.271$q$, $q$2026-12-08 23:34:07.271$q$, NULL),
(102, $q$d310f69d-055a-4c69-9d4f-47d53213eb0b$q$, 21, $q$B$q$, $q$Koperasi di tepi Danau Singkarak itu bekerja sama memasarkan kacang bogor dan ukiran Jepara.$q$, NULL, true, $q$2026-12-08 23:34:07.271$q$, $q$2026-12-08 23:34:07.271$q$, NULL),
(103, $q$332f76e9-ec24-45b1-b360-fdfa1eeb4309$q$, 21, $q$C$q$, $q$Gubernur yang baru dilantik itu menanda tangani berkas pertanggungjawaban anggaran pendidikan.$q$, NULL, false, $q$2026-12-08 23:34:07.271$q$, $q$2026-12-08 23:34:07.271$q$, NULL),
(104, $q$1f4fbde4-0a5c-4c06-8ccf-81c6adc8ce73$q$, 21, $q$D$q$, $q$Teknologi penanganan pasca panen membantu petani gula jawa menjaga kualitas produksi.$q$, NULL, false, $q$2026-12-08 23:34:07.271$q$, $q$2026-12-08 23:34:07.271$q$, NULL),
(105, $q$60a1877c-d6b0-417c-9f1a-cc78c4cab96f$q$, 21, $q$E$q$, $q$Kepentingan keselamatan siswa di laboratorium tidak boleh di sampingkan oleh siapa pun.$q$, NULL, false, $q$2026-12-08 23:34:07.271$q$, $q$2026-12-08 23:34:07.271$q$, NULL),
(106, $q$527461aa-4251-4612-bd30-5cecdbd45232$q$, 22, $q$A$q$, $q$Menghapus kata "Bagi" dan mengubah kata "mengumpulkan" menjadi "pengumpulan".$q$, NULL, true, $q$2026-12-08 23:34:07.299$q$, $q$2026-12-08 23:34:07.299$q$, NULL),
(107, $q$fa4f6d76-f38a-440f-b7f2-9f5caddc5977$q$, 22, $q$B$q$, $q$Mengganti kata "Bagi" dengan "Kepada" dan mempertahankan kata "mengumpulkan".$q$, NULL, false, $q$2026-12-08 23:34:07.299$q$, $q$2026-12-08 23:34:07.299$q$, NULL),
(108, $q$1d62cb06-db04-4318-a0f5-1716364e2da9$q$, 22, $q$C$q$, $q$Mengubah "diwajibkan" menjadi "mewajibkan" tanpa menghapus kata "Bagi".$q$, NULL, false, $q$2026-12-08 23:34:07.299$q$, $q$2026-12-08 23:34:07.299$q$, NULL),
(109, $q$4d1de1a4-f19b-46b5-9b12-6454b331b7ee$q$, 22, $q$D$q$, $q$Menambahkan kata "para" setelah "seluruh" dan mengubah "pencatatan" menjadi "mencatat".$q$, NULL, false, $q$2026-12-08 23:34:07.299$q$, $q$2026-12-08 23:34:07.299$q$, NULL),
(110, $q$8c3cbb5d-858e-4d65-82eb-8d552ee12847$q$, 22, $q$E$q$, $q$Memberi tanda koma setelah kata "astronomi" dan mengubah "kalibrasi" menjadi "mengkalibrasi".$q$, NULL, false, $q$2026-12-08 23:34:07.299$q$, $q$2026-12-08 23:34:07.299$q$, NULL),
(111, $q$b280408e-5866-4a8b-8aad-497566ba7849$q$, 23, $q$A$q$, $q$Berdasarkan hasil analisa laboratorium, kontaminasi timbal beresiko merusak jaringan saraf.$q$, NULL, false, $q$2026-12-08 23:34:07.340$q$, $q$2026-12-08 23:34:07.340$q$, NULL),
(112, $q$a27504cf-741f-4b22-832d-c6b7fcca0f17$q$, 23, $q$B$q$, $q$Siswa kelas dua belas mengikuti ujian praktek biologi, karena nilai praktikum masuk ke rapor akhir.$q$, NULL, false, $q$2026-12-08 23:34:07.340$q$, $q$2026-12-08 23:34:07.340$q$, NULL),
(113, $q$1d1ba62e-d749-43e5-961e-37b1175e2268$q$, 23, $q$C$q$, $q$Namun demikian, ketersediaan pupuk urea, kompos dan dolomit masih mencukupi hingga akhir musim.$q$, NULL, false, $q$2026-12-08 23:34:07.340$q$, $q$2026-12-08 23:34:07.340$q$, NULL),
(114, $q$38084b5b-82a6-419f-8cd5-0a72d311e1ee$q$, 23, $q$D$q$, $q$Ketika kelembapan udara meningkat drastis, jamur patogen dapat memengaruhi kualitas panen teh, kopi, dan kakao.$q$, NULL, true, $q$2026-12-08 23:34:07.340$q$, $q$2026-12-08 23:34:07.340$q$, NULL),
(115, $q$0532a1f2-abd9-4846-bf9e-679d681ef085$q$, 23, $q$E$q$, $q$Panitia seleksi terpaksa merubah jadual wawancara peserta karena gangguan listrik regional.$q$, NULL, false, $q$2026-12-08 23:34:07.340$q$, $q$2026-12-08 23:34:07.340$q$, NULL),
(116, $q$b367338a-e3f7-4092-81eb-4fd1cfc2665e$q$, 24, $q$A$q$, $q$Para peneliti oseanografi menemukan spesies karang baru di perairan Maluku.$q$, NULL, false, $q$2026-12-08 23:34:07.358$q$, $q$2026-12-08 23:34:07.358$q$, NULL),
(117, $q$8ef04a92-b4ac-44e0-af2c-034f66d6e171$q$, 24, $q$B$q$, $q$Pada musim kemarau panjang, permukaan air waduk irigasi menyusut tajam.$q$, NULL, false, $q$2026-12-08 23:34:07.358$q$, $q$2026-12-08 23:34:07.358$q$, NULL),
(118, $q$85e8b34d-b519-4403-bf99-26e371ca86a9$q$, 24, $q$C$q$, $q$Melalui satelit cuaca polar, badan meteorologi memetakan pergerakan siklon tropis.$q$, NULL, true, $q$2026-12-08 23:34:07.358$q$, $q$2026-12-08 23:34:07.358$q$, NULL),
(119, $q$bc2a378e-d388-4e2f-904b-df740bbf7aaa$q$, 24, $q$D$q$, $q$Di aula utama universitas diselenggarakan pameran inovasi robotika pelajar.$q$, NULL, false, $q$2026-12-08 23:34:07.358$q$, $q$2026-12-08 23:34:07.358$q$, NULL),
(120, $q$8eab17fd-cfc8-43b7-8a14-bf7924982063$q$, 24, $q$E$q$, $q$Temuan fosil purba tersebut menjadi bukti penting migrasi fauna prasejarah.$q$, NULL, false, $q$2026-12-08 23:34:07.358$q$, $q$2026-12-08 23:34:07.358$q$, NULL),
(121, $q$e1e5b87b-a71b-4868-8850-fa8bd9fc2e9a$q$, 25, $q$A$q$, $q$dano neva tupo korazu$q$, NULL, false, $q$2026-12-08 23:34:07.383$q$, $q$2026-12-08 23:34:07.383$q$, NULL),
(122, $q$34b3d3ca-e7bc-4be9-9d6c-aea0c7c0f4a8$q$, 25, $q$B$q$, $q$kora tupo dano nevazu$q$, NULL, true, $q$2026-12-08 23:34:07.383$q$, $q$2026-12-08 23:34:07.383$q$, NULL),
(123, $q$d8fa2268-c2d8-40ea-96c1-d0a44fb3ec95$q$, 25, $q$C$q$, $q$korazu tupo dano neva$q$, NULL, false, $q$2026-12-08 23:34:07.383$q$, $q$2026-12-08 23:34:07.383$q$, NULL),
(124, $q$74bda9dc-55a0-4e83-ad0c-3e9728084faf$q$, 25, $q$D$q$, $q$kora nevazu tupo dano$q$, NULL, false, $q$2026-12-08 23:34:07.383$q$, $q$2026-12-08 23:34:07.383$q$, NULL),
(125, $q$6e02e6c7-4951-4e7c-b8ca-c6ccaa474ca0$q$, 25, $q$E$q$, $q$danozu neva tupo kora$q$, NULL, false, $q$2026-12-08 23:34:07.383$q$, $q$2026-12-08 23:34:07.383$q$, NULL),
(126, $q$9f2f4e03-3cee-43ec-9b67-d57d7ae68b94$q$, 26, $q$A$q$, $q$Rp17.000$q$, NULL, false, $q$2026-12-08 23:34:07.413$q$, $q$2026-12-08 23:34:07.413$q$, NULL),
(127, $q$5ce5ffc9-dac2-48de-a227-c3b4c67d6a7c$q$, 26, $q$B$q$, $q$Rp18.500$q$, NULL, false, $q$2026-12-08 23:34:07.413$q$, $q$2026-12-08 23:34:07.413$q$, NULL),
(128, $q$5dd86b8e-1921-4bb5-80d0-727b11afb510$q$, 26, $q$C$q$, $q$Rp20.000$q$, NULL, true, $q$2026-12-08 23:34:07.413$q$, $q$2026-12-08 23:34:07.413$q$, NULL),
(129, $q$c4ddc2b9-dd06-4f29-b8ce-39906ca3c4de$q$, 26, $q$D$q$, $q$Rp21.500$q$, NULL, false, $q$2026-12-08 23:34:07.413$q$, $q$2026-12-08 23:34:07.413$q$, NULL),
(130, $q$ff2d215d-25f1-4273-9352-9357d01490e2$q$, 26, $q$E$q$, $q$Rp23.000$q$, NULL, false, $q$2026-12-08 23:34:07.413$q$, $q$2026-12-08 23:34:07.413$q$, NULL),
(131, $q$3324e372-f65c-417a-b970-c85e1ab86107$q$, 27, $q$A$q$, $q$4 teknisi$q$, NULL, false, $q$2026-12-08 23:34:07.437$q$, $q$2026-12-08 23:34:07.437$q$, NULL),
(132, $q$15caf4b1-2d22-4f78-b4a3-809359baa21d$q$, 27, $q$B$q$, $q$5 teknisi$q$, NULL, false, $q$2026-12-08 23:34:07.437$q$, $q$2026-12-08 23:34:07.437$q$, NULL),
(133, $q$9d51b282-ecb2-443d-8fb3-9f439ab22484$q$, 27, $q$C$q$, $q$6 teknisi$q$, NULL, true, $q$2026-12-08 23:34:07.437$q$, $q$2026-12-08 23:34:07.437$q$, NULL),
(134, $q$83ffbf05-fbd2-4e91-8db2-f75b2f48d0f1$q$, 27, $q$D$q$, $q$8 teknisi$q$, NULL, false, $q$2026-12-08 23:34:07.437$q$, $q$2026-12-08 23:34:07.437$q$, NULL),
(135, $q$ff50abb9-a31e-42af-82c1-839e8a0b4ba3$q$, 27, $q$E$q$, $q$9 teknisi$q$, NULL, false, $q$2026-12-08 23:34:07.437$q$, $q$2026-12-08 23:34:07.437$q$, NULL),
(136, $q$b0bec738-61fe-46e1-9bf6-b6961ea167a0$q$, 28, $q$A$q$, $q$450 kali$q$, NULL, false, $q$2026-12-08 23:34:07.457$q$, $q$2026-12-08 23:34:07.457$q$, NULL),
(137, $q$35aa9219-b5d6-477b-9894-a1ee6c1bb367$q$, 28, $q$B$q$, $q$500 kali$q$, NULL, false, $q$2026-12-08 23:34:07.457$q$, $q$2026-12-08 23:34:07.457$q$, NULL),
(138, $q$a964a6be-40c9-474a-9496-6df8ae68d470$q$, 28, $q$C$q$, $q$550 kali$q$, NULL, false, $q$2026-12-08 23:34:07.457$q$, $q$2026-12-08 23:34:07.457$q$, NULL),
(139, $q$8e388906-ca18-4a93-b000-497f331b9d4d$q$, 28, $q$D$q$, $q$600 kali$q$, NULL, true, $q$2026-12-08 23:34:07.457$q$, $q$2026-12-08 23:34:07.457$q$, NULL),
(140, $q$3b70b32b-7bc4-4572-89f6-96338728ef44$q$, 28, $q$E$q$, $q$660 kali$q$, NULL, false, $q$2026-12-08 23:34:07.457$q$, $q$2026-12-08 23:34:07.457$q$, NULL),
(141, $q$88774cf9-b01b-4d11-9fdd-1588b24726a0$q$, 29, $q$A$q$, $q$1/6$q$, NULL, false, $q$2026-12-08 23:34:07.470$q$, $q$2026-12-08 23:34:07.470$q$, NULL),
(142, $q$0d107c4c-dbd8-4070-b1df-3c606ca4b64f$q$, 29, $q$B$q$, $q$10/31$q$, NULL, true, $q$2026-12-08 23:34:07.470$q$, $q$2026-12-08 23:34:07.470$q$, NULL),
(143, $q$cd19bf04-bc67-45fd-b4cc-abe5ef581d67$q$, 29, $q$C$q$, $q$2/5$q$, NULL, false, $q$2026-12-08 23:34:07.470$q$, $q$2026-12-08 23:34:07.470$q$, NULL),
(144, $q$8110b5f8-5c0f-4aff-9ed6-5b72950ae44c$q$, 29, $q$D$q$, $q$21/31$q$, NULL, false, $q$2026-12-08 23:34:07.470$q$, $q$2026-12-08 23:34:07.470$q$, NULL),
(145, $q$b68053aa-14e3-487c-a152-a7c88d496a9f$q$, 29, $q$E$q$, $q$31/60$q$, NULL, false, $q$2026-12-08 23:34:07.470$q$, $q$2026-12-08 23:34:07.470$q$, NULL),
(146, $q$12c8536c-0929-4f12-92bf-f512e74e0c40$q$, 30, $q$A$q$, $q$Periode 2023 ke 2024 dengan laju pertumbuhan 24 persen.$q$, NULL, false, $q$2026-12-08 23:34:07.489$q$, $q$2026-12-08 23:34:07.489$q$, NULL),
(147, $q$9394f33b-fba3-40d4-b636-0350aa3676b1$q$, 30, $q$B$q$, $q$Periode 2022 ke 2023 saja karena basis peserta awalnya paling kecil, yaitu 20 persen.$q$, NULL, false, $q$2026-12-08 23:34:07.489$q$, $q$2026-12-08 23:34:07.489$q$, NULL),
(148, $q$b3bc3565-eb76-4b0e-8eaf-45980874c9ce$q$, 30, $q$C$q$, $q$Periode 2024 ke 2025 saja dengan laju pertumbuhan 31 persen.$q$, NULL, false, $q$2026-12-08 23:34:07.489$q$, $q$2026-12-08 23:34:07.489$q$, NULL),
(149, $q$f938f0bf-6e82-4e43-a46d-457c1432aaf8$q$, 30, $q$D$q$, $q$Periode 2022 ke 2023 dan periode 2024 ke 2025 sama-sama mencatat laju tertinggi sebesar 25 persen.$q$, NULL, true, $q$2026-12-08 23:34:07.489$q$, $q$2026-12-08 23:34:07.489$q$, NULL),
(150, $q$d7bb6719-0b27-4584-a3ff-081abaa2b794$q$, 30, $q$E$q$, $q$Ketiga periode tahunan memiliki laju pertumbuhan persentase yang identik sebesar 24 persen.$q$, NULL, false, $q$2026-12-08 23:34:07.489$q$, $q$2026-12-08 23:34:07.489$q$, NULL);
INSERT INTO "tryout_options" ("id", "uuid", "question_id", "option_label", "option_text", "image_url", "is_correct", "created_at", "updated_at", "deleted_at") VALUES
(151, $q$e87fd271-acc9-4967-8d23-4833e462c942$q$, 31, $q$A$q$, $q$-4$q$, NULL, false, $q$2026-12-08 23:34:07.534$q$, $q$2026-12-08 23:34:07.534$q$, NULL),
(152, $q$5705354e-cd8a-4ebb-8158-9c2a93054772$q$, 31, $q$B$q$, $q$1$q$, NULL, false, $q$2026-12-08 23:34:07.534$q$, $q$2026-12-08 23:34:07.534$q$, NULL),
(153, $q$3d30e826-af15-4756-a05b-2c35b60c704b$q$, 31, $q$C$q$, $q$2$q$, NULL, false, $q$2026-12-08 23:34:07.534$q$, $q$2026-12-08 23:34:07.534$q$, NULL),
(154, $q$55793b97-27c1-46f9-b6d3-cc2a624dd90f$q$, 31, $q$D$q$, $q$4$q$, NULL, true, $q$2026-12-08 23:34:07.534$q$, $q$2026-12-08 23:34:07.534$q$, NULL),
(155, $q$d168b0ce-437e-40ab-b41f-aa085f643c17$q$, 31, $q$E$q$, $q$8$q$, NULL, false, $q$2026-12-08 23:34:07.534$q$, $q$2026-12-08 23:34:07.534$q$, NULL),
(156, $q$dcbe942a-9e54-420f-97f2-64cb70cf12b2$q$, 32, $q$A$q$, $q$2$q$, NULL, false, $q$2026-12-08 23:34:07.553$q$, $q$2026-12-08 23:34:07.553$q$, NULL),
(157, $q$576e26ad-24eb-4da7-857c-84b3a26e38f2$q$, 32, $q$B$q$, $q$4$q$, NULL, true, $q$2026-12-08 23:34:07.553$q$, $q$2026-12-08 23:34:07.553$q$, NULL),
(158, $q$24b49770-2465-4150-929a-ee2d8416e73c$q$, 32, $q$C$q$, $q$6$q$, NULL, false, $q$2026-12-08 23:34:07.553$q$, $q$2026-12-08 23:34:07.553$q$, NULL),
(159, $q$69973cb3-f7e5-4ed7-aff1-655b3b3df8f0$q$, 32, $q$D$q$, $q$8$q$, NULL, false, $q$2026-12-08 23:34:07.553$q$, $q$2026-12-08 23:34:07.553$q$, NULL),
(160, $q$29acb0d3-bd90-4d56-89b7-9b5f854efd37$q$, 32, $q$E$q$, $q$10$q$, NULL, false, $q$2026-12-08 23:34:07.553$q$, $q$2026-12-08 23:34:07.553$q$, NULL),
(161, $q$1e9d80e7-7818-47c4-911b-794b3ef706a9$q$, 33, $q$A$q$, $q$12$q$, NULL, false, $q$2026-12-08 23:34:07.570$q$, $q$2026-12-08 23:34:07.570$q$, NULL),
(162, $q$4ec3ab2c-701d-47ad-93e6-a70e77d6961a$q$, 33, $q$B$q$, $q$16$q$, NULL, false, $q$2026-12-08 23:34:07.570$q$, $q$2026-12-08 23:34:07.570$q$, NULL),
(163, $q$4c25248d-7c38-4f26-b17a-7f4206455157$q$, 33, $q$C$q$, $q$20$q$, NULL, false, $q$2026-12-08 23:34:07.570$q$, $q$2026-12-08 23:34:07.570$q$, NULL),
(164, $q$be085e84-419e-45cb-bf05-06b41951f075$q$, 33, $q$D$q$, $q$24$q$, NULL, true, $q$2026-12-08 23:34:07.570$q$, $q$2026-12-08 23:34:07.570$q$, NULL),
(165, $q$b48f84fe-c75b-462a-9056-8f39c5e7f080$q$, 33, $q$E$q$, $q$28$q$, NULL, false, $q$2026-12-08 23:34:07.570$q$, $q$2026-12-08 23:34:07.570$q$, NULL),
(166, $q$efac0ebc-e98c-445f-9a67-7b7f0f835ccb$q$, 34, $q$A$q$, $q$42 cm^2$q$, NULL, false, $q$2026-12-08 23:34:07.602$q$, $q$2026-12-08 23:34:07.602$q$, NULL),
(167, $q$976f1c55-228a-4999-a106-6a5b063f9f83$q$, 34, $q$B$q$, $q$84 cm^2$q$, NULL, false, $q$2026-12-08 23:34:07.602$q$, $q$2026-12-08 23:34:07.602$q$, NULL),
(168, $q$07bc1b8c-cb97-47c7-bbe5-42a2533f6191$q$, 34, $q$C$q$, $q$112 cm^2$q$, NULL, false, $q$2026-12-08 23:34:07.602$q$, $q$2026-12-08 23:34:07.602$q$, NULL),
(169, $q$2ceaec74-50e4-4fbc-a912-cdbb7fc30c95$q$, 34, $q$D$q$, $q$168 cm^2$q$, NULL, true, $q$2026-12-08 23:34:07.602$q$, $q$2026-12-08 23:34:07.602$q$, NULL),
(170, $q$ccd867c8-de1d-4265-8399-679ef43ad224$q$, 34, $q$E$q$, $q$224 cm^2$q$, NULL, false, $q$2026-12-08 23:34:07.602$q$, $q$2026-12-08 23:34:07.602$q$, NULL),
(171, $q$5400173a-10d0-4a1d-9903-fec21570ae4d$q$, 35, $q$A$q$, $q$2x + 3$q$, NULL, false, $q$2026-12-08 23:34:07.621$q$, $q$2026-12-08 23:34:07.621$q$, NULL),
(172, $q$619db8be-c506-46f5-a576-e6a9ba3823ec$q$, 35, $q$B$q$, $q$3x - 1$q$, NULL, false, $q$2026-12-08 23:34:07.621$q$, $q$2026-12-08 23:34:07.621$q$, NULL),
(173, $q$8ea41595-9f02-47a7-ad0e-7d037f70134e$q$, 35, $q$C$q$, $q$3x + 1$q$, NULL, true, $q$2026-12-08 23:34:07.621$q$, $q$2026-12-08 23:34:07.621$q$, NULL),
(174, $q$4798dfca-30d3-4f69-af9f-528c8b404135$q$, 35, $q$D$q$, $q$x + 5$q$, NULL, false, $q$2026-12-08 23:34:07.621$q$, $q$2026-12-08 23:34:07.621$q$, NULL),
(175, $q$ae92c0df-833d-40f0-860a-69dd298375dc$q$, 35, $q$E$q$, $q$-3x + 13$q$, NULL, false, $q$2026-12-08 23:34:07.621$q$, $q$2026-12-08 23:34:07.621$q$, NULL),
(176, $q$9d37a39a-2271-40d2-ae33-a2ad32e7f5cc$q$, 36, $q$A$q$, $q$a = 1,5 m/s^2 dan T = 35 N$q$, NULL, false, $q$2026-12-08 23:34:07.656$q$, $q$2026-12-08 23:34:07.656$q$, NULL),
(177, $q$a1effb87-e1f3-48b3-a7f8-35beab7bd636$q$, 36, $q$B$q$, $q$a = 2,0 m/s^2 dan T = 40 N$q$, NULL, true, $q$2026-12-08 23:34:07.656$q$, $q$2026-12-08 23:34:07.656$q$, NULL),
(178, $q$c19d51ec-953a-4901-a418-7f90783cf248$q$, 36, $q$C$q$, $q$a = 2,0 m/s^2 dan T = 30 N$q$, NULL, false, $q$2026-12-08 23:34:07.656$q$, $q$2026-12-08 23:34:07.656$q$, NULL),
(179, $q$d03a0202-5d58-4d2d-bee1-a1e339fd6e49$q$, 36, $q$D$q$, $q$a = 4,0 m/s^2 dan T = 30 N$q$, NULL, false, $q$2026-12-08 23:34:07.656$q$, $q$2026-12-08 23:34:07.656$q$, NULL),
(180, $q$11f8d4d1-c755-46fd-ad4d-450e87dcadd8$q$, 36, $q$E$q$, $q$a = 0 m/s^2 dan T = 50 N$q$, NULL, false, $q$2026-12-08 23:34:07.656$q$, $q$2026-12-08 23:34:07.656$q$, NULL),
(181, $q$a28898e2-4938-4920-be9a-e430450748c3$q$, 37, $q$A$q$, $q$0 joule$q$, NULL, false, $q$2026-12-08 23:34:07.681$q$, $q$2026-12-08 23:34:07.681$q$, NULL),
(182, $q$68f271ea-8996-4609-ae82-6bd2e94dd0fb$q$, 37, $q$B$q$, $q$60 joule$q$, NULL, false, $q$2026-12-08 23:34:07.681$q$, $q$2026-12-08 23:34:07.681$q$, NULL),
(183, $q$41938113-0a22-4e1d-965d-183e3e36b2d6$q$, 37, $q$C$q$, $q$90 joule$q$, NULL, true, $q$2026-12-08 23:34:07.681$q$, $q$2026-12-08 23:34:07.681$q$, NULL),
(184, $q$1fae66ba-6310-4c4e-bf26-5a07d0e8348c$q$, 37, $q$D$q$, $q$160 joule$q$, NULL, false, $q$2026-12-08 23:34:07.681$q$, $q$2026-12-08 23:34:07.681$q$, NULL),
(185, $q$27ae828e-c010-43d7-9568-b1e9092b5708$q$, 37, $q$E$q$, $q$250 joule$q$, NULL, false, $q$2026-12-08 23:34:07.681$q$, $q$2026-12-08 23:34:07.681$q$, NULL),
(186, $q$d484ea8c-5666-4161-9b57-0f5eed2bc649$q$, 38, $q$A$q$, $q$Bola A menjadi 4 m/s ke kiri dan Bola B menjadi 6 m/s ke kanan.$q$, NULL, true, $q$2026-12-08 23:34:07.701$q$, $q$2026-12-08 23:34:07.701$q$, NULL),
(187, $q$190fa7aa-8644-4f8d-a69d-06b57fc65726$q$, 38, $q$B$q$, $q$Kedua bola berhenti seketika di titik tumbukan.$q$, NULL, false, $q$2026-12-08 23:34:07.701$q$, $q$2026-12-08 23:34:07.701$q$, NULL),
(188, $q$17e6f5cf-ff3d-4e48-a451-0d7bc43ea0f8$q$, 38, $q$C$q$, $q$Kedua bola bergerak bersama ke kanan dengan kelajuan 1 m/s.$q$, NULL, false, $q$2026-12-08 23:34:07.701$q$, $q$2026-12-08 23:34:07.701$q$, NULL),
(189, $q$bda3afe9-de55-45b7-ab71-7f7a337d2193$q$, 38, $q$D$q$, $q$Bola A menjadi 6 m/s ke kiri dan Bola B menjadi 4 m/s ke kanan.$q$, NULL, false, $q$2026-12-08 23:34:07.701$q$, $q$2026-12-08 23:34:07.701$q$, NULL),
(190, $q$499f074f-b5d7-4907-b6f5-49a2e7730f05$q$, 38, $q$E$q$, $q$Bola A menjadi 2 m/s ke kiri dan Bola B menjadi 4 m/s ke kanan.$q$, NULL, false, $q$2026-12-08 23:34:07.701$q$, $q$2026-12-08 23:34:07.701$q$, NULL),
(191, $q$1fdf4fb1-6767-4035-96d6-b9829d07c9bd$q$, 39, $q$A$q$, $q$10 watt$q$, NULL, false, $q$2026-12-08 23:34:07.724$q$, $q$2026-12-08 23:34:07.724$q$, NULL),
(192, $q$93cc9260-13e6-4f28-89fa-7a8d35e46603$q$, 39, $q$B$q$, $q$20 watt$q$, NULL, true, $q$2026-12-08 23:34:07.724$q$, $q$2026-12-08 23:34:07.724$q$, NULL),
(193, $q$9a878215-e757-49bc-ab6c-a4ae676ee519$q$, 39, $q$C$q$, $q$40 watt$q$, NULL, false, $q$2026-12-08 23:34:07.724$q$, $q$2026-12-08 23:34:07.724$q$, NULL),
(194, $q$f53a6047-af2a-472b-bd87-b649243f3dea$q$, 39, $q$D$q$, $q$60 watt$q$, NULL, false, $q$2026-12-08 23:34:07.724$q$, $q$2026-12-08 23:34:07.724$q$, NULL),
(195, $q$903f7a47-d948-4601-be68-79f8b8a491ee$q$, 39, $q$E$q$, $q$80 watt$q$, NULL, false, $q$2026-12-08 23:34:07.724$q$, $q$2026-12-08 23:34:07.724$q$, NULL),
(196, $q$d3cf83fb-6110-4502-ba39-9787f559d746$q$, 40, $q$A$q$, $q$1,0 A$q$, NULL, false, $q$2026-12-08 23:34:07.739$q$, $q$2026-12-08 23:34:07.739$q$, NULL),
(197, $q$193202aa-e772-4f08-a28c-b640dc18635a$q$, 40, $q$B$q$, $q$1,5 A$q$, NULL, false, $q$2026-12-08 23:34:07.739$q$, $q$2026-12-08 23:34:07.739$q$, NULL),
(198, $q$4aa5e455-6ca6-4af2-bc3b-c0fa812e211c$q$, 40, $q$C$q$, $q$2,0 A$q$, NULL, true, $q$2026-12-08 23:34:07.739$q$, $q$2026-12-08 23:34:07.739$q$, NULL),
(199, $q$07c43d0b-571a-4107-abbc-5e7c2e234b2b$q$, 40, $q$D$q$, $q$2,4 A$q$, NULL, false, $q$2026-12-08 23:34:07.739$q$, $q$2026-12-08 23:34:07.739$q$, NULL),
(200, $q$872bd3ff-309a-47be-baa5-5c4492ada2b3$q$, 40, $q$E$q$, $q$3,0 A$q$, NULL, false, $q$2026-12-08 23:34:07.739$q$, $q$2026-12-08 23:34:07.739$q$, NULL);
INSERT INTO "tryout_options" ("id", "uuid", "question_id", "option_label", "option_text", "image_url", "is_correct", "created_at", "updated_at", "deleted_at") VALUES
(201, $q$092628f6-c31b-491d-ab5b-918f1377ea0e$q$, 41, $q$A$q$, $q$5,0$q$, NULL, false, $q$2026-12-08 23:34:07.797$q$, $q$2026-12-08 23:34:07.797$q$, NULL),
(202, $q$547ece29-b3a2-45bf-9891-e73ef9ff3406$q$, 41, $q$B$q$, $q$5 + log 2$q$, NULL, false, $q$2026-12-08 23:34:07.797$q$, $q$2026-12-08 23:34:07.797$q$, NULL),
(203, $q$e066830c-b252-4be0-8489-eeb7b18cf4b3$q$, 41, $q$C$q$, $q$8,5$q$, NULL, false, $q$2026-12-08 23:34:07.797$q$, $q$2026-12-08 23:34:07.797$q$, NULL),
(204, $q$4c9d7ca0-4689-4131-8abc-2461fb672c50$q$, 41, $q$D$q$, $q$9,0$q$, NULL, true, $q$2026-12-08 23:34:07.797$q$, $q$2026-12-08 23:34:07.797$q$, NULL),
(205, $q$8e595708-ba67-481e-bf52-40713e8f7bde$q$, 41, $q$E$q$, $q$9 + log 2$q$, NULL, false, $q$2026-12-08 23:34:07.797$q$, $q$2026-12-08 23:34:07.797$q$, NULL),
(206, $q$6a768026-351b-4c57-9c64-9483ac4b804d$q$, 42, $q$A$q$, $q$v = k [NO] [Br2] ; orde total 2$q$, NULL, false, $q$2026-12-08 23:34:07.819$q$, $q$2026-12-08 23:34:07.819$q$, NULL),
(207, $q$1679471b-2349-4445-8d61-c23c8ccd1070$q$, 42, $q$B$q$, $q$v = k [NO]^2 [Br2] ; orde total 3$q$, NULL, true, $q$2026-12-08 23:34:07.819$q$, $q$2026-12-08 23:34:07.819$q$, NULL),
(208, $q$596085ea-47fa-4147-acea-61b6ead478b7$q$, 42, $q$C$q$, $q$v = k [NO] [Br2]^2 ; orde total 3$q$, NULL, false, $q$2026-12-08 23:34:07.819$q$, $q$2026-12-08 23:34:07.819$q$, NULL),
(209, $q$1b39579e-6ec5-4da8-a4ab-60163c736fd9$q$, 42, $q$D$q$, $q$v = k [NO]^2 [Br2]^2 ; orde total 4$q$, NULL, false, $q$2026-12-08 23:34:07.819$q$, $q$2026-12-08 23:34:07.819$q$, NULL),
(210, $q$60da5334-9ff4-4eea-a4cc-6fd3d9e705f1$q$, 42, $q$E$q$, $q$v = k [NO]^2 ; orde total 2$q$, NULL, false, $q$2026-12-08 23:34:07.819$q$, $q$2026-12-08 23:34:07.819$q$, NULL),
(211, $q$630409e2-236e-4d4d-acd6-9e17e6150011$q$, 43, $q$A$q$, $q$1,587 gram$q$, NULL, false, $q$2026-12-08 23:34:07.839$q$, $q$2026-12-08 23:34:07.839$q$, NULL),
(212, $q$f65fe73c-bf9e-4b11-8c2d-bd06f1d537ca$q$, 43, $q$B$q$, $q$3,175 gram$q$, NULL, true, $q$2026-12-08 23:34:07.839$q$, $q$2026-12-08 23:34:07.839$q$, NULL),
(213, $q$2bf282d8-c66a-4e0a-9822-aab996fde4cc$q$, 43, $q$C$q$, $q$6,350 gram$q$, NULL, false, $q$2026-12-08 23:34:07.839$q$, $q$2026-12-08 23:34:07.839$q$, NULL),
(214, $q$483bcb19-e457-402e-b038-a9f790273859$q$, 43, $q$D$q$, $q$9,650 gram$q$, NULL, false, $q$2026-12-08 23:34:07.839$q$, $q$2026-12-08 23:34:07.839$q$, NULL),
(215, $q$a6e3e75e-71da-4222-9401-1e3b6169c0d2$q$, 43, $q$E$q$, $q$12,700 gram$q$, NULL, false, $q$2026-12-08 23:34:07.839$q$, $q$2026-12-08 23:34:07.839$q$, NULL),
(216, $q$8003eeb3-50a7-4dbf-b39d-6621fac61226$q$, 44, $q$A$q$, $q$4 CO2 dan 6 NADH$q$, NULL, false, $q$2026-12-08 23:34:07.862$q$, $q$2026-12-08 23:34:07.862$q$, NULL),
(217, $q$c3404b9d-e986-4ef7-a370-36ae65afe3d4$q$, 44, $q$B$q$, $q$6 CO2 dan 10 NADH$q$, NULL, false, $q$2026-12-08 23:34:07.862$q$, $q$2026-12-08 23:34:07.862$q$, NULL),
(218, $q$f3ef7ae8-c3f3-4ee3-b033-059c26ad67c7$q$, 44, $q$C$q$, $q$8 CO2 dan 12 NADH$q$, NULL, true, $q$2026-12-08 23:34:07.862$q$, $q$2026-12-08 23:34:07.862$q$, NULL),
(219, $q$7c55ef5d-92f6-42b2-8fae-80f61c0098ff$q$, 44, $q$D$q$, $q$12 CO2 dan 16 NADH$q$, NULL, false, $q$2026-12-08 23:34:07.862$q$, $q$2026-12-08 23:34:07.862$q$, NULL),
(220, $q$f8b2af6a-6237-4ab5-a2fe-a510ddeb428b$q$, 44, $q$E$q$, $q$12 CO2 dan 20 NADH$q$, NULL, false, $q$2026-12-08 23:34:07.862$q$, $q$2026-12-08 23:34:07.862$q$, NULL),
(221, $q$1f3bf48b-dda5-4f26-8589-3a5673c3dc10$q$, 45, $q$A$q$, $q$20 bibit$q$, NULL, false, $q$2026-12-08 23:34:07.882$q$, $q$2026-12-08 23:34:07.882$q$, NULL),
(222, $q$087ae0f8-c8da-4545-b09a-322604e3f584$q$, 45, $q$B$q$, $q$40 bibit$q$, NULL, false, $q$2026-12-08 23:34:07.882$q$, $q$2026-12-08 23:34:07.882$q$, NULL),
(223, $q$6cf60be6-bb44-4104-99aa-ba0368b29866$q$, 45, $q$C$q$, $q$60 bibit$q$, NULL, false, $q$2026-12-08 23:34:07.882$q$, $q$2026-12-08 23:34:07.882$q$, NULL),
(224, $q$55137a4a-e0a4-4fad-8470-dd18c96cf996$q$, 45, $q$D$q$, $q$80 bibit$q$, NULL, true, $q$2026-12-08 23:34:07.882$q$, $q$2026-12-08 23:34:07.882$q$, NULL),
(225, $q$ab34857f-cef9-4bd2-97f3-806882d448ff$q$, 45, $q$E$q$, $q$160 bibit$q$, NULL, false, $q$2026-12-08 23:34:07.882$q$, $q$2026-12-08 23:34:07.882$q$, NULL),
(226, $q$89724605-cef0-416b-9173-9b7badddd9fb$q$, 46, $q$A$q$, $q$Q' = 18 dan P' = Rp64.000$q$, NULL, false, $q$2026-12-08 23:34:07.917$q$, $q$2026-12-08 23:34:07.917$q$, NULL),
(227, $q$a9957fcf-764b-4990-908f-9ce3b77fdbd6$q$, 46, $q$B$q$, $q$Q' = 20 dan P' = Rp60.000$q$, NULL, false, $q$2026-12-08 23:34:07.917$q$, $q$2026-12-08 23:34:07.917$q$, NULL),
(228, $q$9b335b21-0fb9-42e3-aa0a-d2a6d0422e6a$q$, 46, $q$C$q$, $q$Q' = 22 dan P' = Rp56.000$q$, NULL, true, $q$2026-12-08 23:34:07.917$q$, $q$2026-12-08 23:34:07.917$q$, NULL),
(229, $q$8c66ea8c-fc62-4203-990a-ebc344f5701b$q$, 46, $q$D$q$, $q$Q' = 24 dan P' = Rp52.000$q$, NULL, false, $q$2026-12-08 23:34:07.917$q$, $q$2026-12-08 23:34:07.917$q$, NULL),
(230, $q$5aab9656-0018-4049-be30-cb4e4dbf51d5$q$, 46, $q$E$q$, $q$Q' = 22 dan P' = Rp64.000$q$, NULL, false, $q$2026-12-08 23:34:07.917$q$, $q$2026-12-08 23:34:07.917$q$, NULL),
(231, $q$467d5cb6-692d-45c9-a710-1e6e334c4102$q$, 47, $q$A$q$, $q$Ec = -1,50 ; barang komplementer$q$, NULL, false, $q$2026-12-08 23:34:07.937$q$, $q$2026-12-08 23:34:07.937$q$, NULL),
(232, $q$36888e1c-2f12-49b9-b33b-8c1abca14b3d$q$, 47, $q$B$q$, $q$Ec = +0,67 ; barang komplementer$q$, NULL, false, $q$2026-12-08 23:34:07.937$q$, $q$2026-12-08 23:34:07.937$q$, NULL),
(233, $q$2c0c3cd2-4613-44de-80f3-818081400f9f$q$, 47, $q$C$q$, $q$Ec = +1,50 ; jasa substitusi$q$, NULL, true, $q$2026-12-08 23:34:07.937$q$, $q$2026-12-08 23:34:07.937$q$, NULL),
(234, $q$70a29a84-a6e4-4ac8-8bb0-898bf5804967$q$, 47, $q$D$q$, $q$Ec = +1,00 ; barang independen$q$, NULL, false, $q$2026-12-08 23:34:07.937$q$, $q$2026-12-08 23:34:07.937$q$, NULL),
(235, $q$ec8ceb15-b7c8-4ed8-aa6f-7d43593bcd52$q$, 47, $q$E$q$, $q$Ec = -0,67 ; barang inferior$q$, NULL, false, $q$2026-12-08 23:34:07.937$q$, $q$2026-12-08 23:34:07.937$q$, NULL),
(236, $q$a4b842af-8e5a-4bb2-b036-72e7087309a0$q$, 48, $q$A$q$, $q$Rp80 triliun$q$, NULL, false, $q$2026-12-08 23:34:07.977$q$, $q$2026-12-08 23:34:07.977$q$, NULL),
(237, $q$cdf5620b-70b2-4ecf-861c-6424165c9427$q$, 48, $q$B$q$, $q$Rp150 triliun$q$, NULL, false, $q$2026-12-08 23:34:07.977$q$, $q$2026-12-08 23:34:07.977$q$, NULL),
(238, $q$421824ff-644b-44af-a815-6dc05ab38f2c$q$, 48, $q$C$q$, $q$Rp180 triliun$q$, NULL, false, $q$2026-12-08 23:34:07.977$q$, $q$2026-12-08 23:34:07.977$q$, NULL),
(239, $q$e4e2df00-16d1-4b21-81e2-3bb8e7b92022$q$, 48, $q$D$q$, $q$Rp240 triliun$q$, NULL, true, $q$2026-12-08 23:34:07.977$q$, $q$2026-12-08 23:34:07.977$q$, NULL),
(240, $q$5ce104d9-277c-4417-8fda-a9f2c06ecc7b$q$, 48, $q$E$q$, $q$Rp300 triliun$q$, NULL, false, $q$2026-12-08 23:34:07.977$q$, $q$2026-12-08 23:34:07.977$q$, NULL),
(241, $q$8c0d288c-4584-4d17-8763-e3a3a5ae75a1$q$, 49, $q$A$q$, $q$Permintaan terhadap rupiah meningkat sehingga nilai tukar rupiah mengalami apresiasi.$q$, NULL, true, $q$2026-12-08 23:34:08.003$q$, $q$2026-12-08 23:34:08.003$q$, NULL),
(242, $q$20c4ad96-e8ff-407d-b723-e1e67af73cd9$q$, 49, $q$B$q$, $q$Penawaran rupiah melonjak tajam sehingga nilai tukar rupiah mengalami depresiasi.$q$, NULL, false, $q$2026-12-08 23:34:08.003$q$, $q$2026-12-08 23:34:08.003$q$, NULL),
(243, $q$11a9243d-5e0d-479c-8c54-b98450445e18$q$, 49, $q$C$q$, $q$Pemerintah secara otomatis telah melakukan kebijakan devaluasi mata uang.$q$, NULL, false, $q$2026-12-08 23:34:08.003$q$, $q$2026-12-08 23:34:08.003$q$, NULL),
(244, $q$2018ec8d-4cd0-46f8-99eb-d783ea67c76d$q$, 49, $q$D$q$, $q$Permintaan terhadap dolar AS meningkat tajam sehingga rupiah melemah.$q$, NULL, false, $q$2026-12-08 23:34:08.003$q$, $q$2026-12-08 23:34:08.003$q$, NULL),
(245, $q$8a9cfefc-4334-4b65-a112-9658ef54b53a$q$, 49, $q$E$q$, $q$Cadangan devisa dan kurs pasar bebas sama sekali tidak terpengaruh oleh arus modal portofolio.$q$, NULL, false, $q$2026-12-08 23:34:08.003$q$, $q$2026-12-08 23:34:08.003$q$, NULL),
(246, $q$aa8e14ac-0d0c-4379-b76d-9443e32a3872$q$, 50, $q$A$q$, $q$Rp106.000.000$q$, NULL, false, $q$2026-12-08 23:34:08.032$q$, $q$2026-12-08 23:34:08.032$q$, NULL),
(247, $q$721109bf-38a6-405b-bb19-f8cbf86faaa7$q$, 50, $q$B$q$, $q$Rp110.000.000$q$, NULL, true, $q$2026-12-08 23:34:08.032$q$, $q$2026-12-08 23:34:08.032$q$, NULL),
(248, $q$d4e1b7a0-2a21-4816-99e3-00ca6d06ee59$q$, 50, $q$C$q$, $q$Rp114.000.000$q$, NULL, false, $q$2026-12-08 23:34:08.032$q$, $q$2026-12-08 23:34:08.032$q$, NULL),
(249, $q$af35e1e4-e94a-4189-930c-003deb85434b$q$, 50, $q$D$q$, $q$Rp115.000.000$q$, NULL, false, $q$2026-12-08 23:34:08.032$q$, $q$2026-12-08 23:34:08.032$q$, NULL),
(250, $q$94c9c6fb-d000-48b2-881d-4367ac9582e1$q$, 50, $q$E$q$, $q$Rp120.000.000$q$, NULL, false, $q$2026-12-08 23:34:08.032$q$, $q$2026-12-08 23:34:08.032$q$, NULL);
INSERT INTO "tryout_options" ("id", "uuid", "question_id", "option_label", "option_text", "image_url", "is_correct", "created_at", "updated_at", "deleted_at") VALUES
(251, $q$0b48e719-1198-4f94-9ceb-f3c95cee196a$q$, 51, $q$A$q$, $q$10 pemeriksaan$q$, NULL, false, $q$2026-12-08 23:34:08.090$q$, $q$2026-12-08 23:34:08.090$q$, NULL),
(252, $q$2af66893-bcea-47ee-a1f4-b0dffd4e8da7$q$, 51, $q$B$q$, $q$18 pemeriksaan$q$, NULL, false, $q$2026-12-08 23:34:08.090$q$, $q$2026-12-08 23:34:08.090$q$, NULL),
(253, $q$a3dff726-2a28-49ad-b56a-bcd4f39c3982$q$, 51, $q$C$q$, $q$20 pemeriksaan$q$, NULL, true, $q$2026-12-08 23:34:08.090$q$, $q$2026-12-08 23:34:08.090$q$, NULL),
(254, $q$56c20c02-0622-437c-80af-f7477ab67f2e$q$, 51, $q$D$q$, $q$500 pemeriksaan$q$, NULL, false, $q$2026-12-08 23:34:08.090$q$, $q$2026-12-08 23:34:08.090$q$, NULL),
(255, $q$0126c247-c09f-4650-b592-ef58264493b3$q$, 51, $q$E$q$, $q$1.000 pemeriksaan$q$, NULL, false, $q$2026-12-08 23:34:08.090$q$, $q$2026-12-08 23:34:08.090$q$, NULL),
(256, $q$3dee0fad-1d08-42b7-bf76-312ca4ca526c$q$, 52, $q$A$q$, $q$9$q$, NULL, false, $q$2026-12-08 23:34:08.104$q$, $q$2026-12-08 23:34:08.104$q$, NULL),
(257, $q$e382915c-d740-42ce-a00b-e20996a8cd70$q$, 52, $q$B$q$, $q$10$q$, NULL, false, $q$2026-12-08 23:34:08.104$q$, $q$2026-12-08 23:34:08.104$q$, NULL),
(258, $q$39d8af8f-cb8d-4854-9629-650e5f37e3b1$q$, 52, $q$C$q$, $q$11$q$, NULL, true, $q$2026-12-08 23:34:08.104$q$, $q$2026-12-08 23:34:08.104$q$, NULL),
(259, $q$f94d6de8-1527-4f5f-8652-291bd938549d$q$, 52, $q$D$q$, $q$12$q$, NULL, false, $q$2026-12-08 23:34:08.104$q$, $q$2026-12-08 23:34:08.104$q$, NULL),
(260, $q$045276cd-2078-484d-b668-7f52eb786391$q$, 52, $q$E$q$, $q$13$q$, NULL, false, $q$2026-12-08 23:34:08.104$q$, $q$2026-12-08 23:34:08.104$q$, NULL),
(261, $q$69a84279-0b27-440e-bf6c-086f4d8d84c4$q$, 53, $q$A$q$, $q$0$q$, NULL, false, $q$2026-12-08 23:34:08.123$q$, $q$2026-12-08 23:34:08.123$q$, NULL),
(262, $q$488f7b12-277d-4e2c-ac72-ee6a8e744eba$q$, 53, $q$B$q$, $q$1$q$, NULL, false, $q$2026-12-08 23:34:08.123$q$, $q$2026-12-08 23:34:08.123$q$, NULL),
(263, $q$c7aa6847-ce86-4388-8140-af8b7b9cf5a9$q$, 53, $q$C$q$, $q$2026$q$, NULL, false, $q$2026-12-08 23:34:08.123$q$, $q$2026-12-08 23:34:08.123$q$, NULL),
(264, $q$aed24b24-3811-4799-9ed5-cc4040baa4ff$q$, 53, $q$D$q$, $q$2027$q$, NULL, true, $q$2026-12-08 23:34:08.123$q$, $q$2026-12-08 23:34:08.123$q$, NULL),
(265, $q$0a03c7d0-a13f-4869-9a1c-59d98447eee8$q$, 53, $q$E$q$, $q$4053$q$, NULL, false, $q$2026-12-08 23:34:08.123$q$, $q$2026-12-08 23:34:08.123$q$, NULL),
(266, $q$11d758de-332a-464a-b1c8-daf342a0ed34$q$, 54, $q$A$q$, $q$2 kegiatan$q$, NULL, false, $q$2026-12-08 23:34:08.143$q$, $q$2026-12-08 23:34:08.143$q$, NULL),
(267, $q$1188aaf5-9b35-47fe-b4e3-19479686d077$q$, 54, $q$B$q$, $q$3 kegiatan$q$, NULL, true, $q$2026-12-08 23:34:08.143$q$, $q$2026-12-08 23:34:08.143$q$, NULL),
(268, $q$5e4713f8-fcc8-4e7b-8be0-a948cf3013d3$q$, 54, $q$C$q$, $q$4 kegiatan$q$, NULL, false, $q$2026-12-08 23:34:08.143$q$, $q$2026-12-08 23:34:08.143$q$, NULL),
(269, $q$4c31ed33-1c1f-4ca8-a259-396fc871095a$q$, 54, $q$D$q$, $q$5 kegiatan$q$, NULL, false, $q$2026-12-08 23:34:08.143$q$, $q$2026-12-08 23:34:08.143$q$, NULL),
(270, $q$1db34be1-a3d3-45d6-bb58-af52e153fffa$q$, 54, $q$E$q$, $q$6 kegiatan$q$, NULL, false, $q$2026-12-08 23:34:08.143$q$, $q$2026-12-08 23:34:08.143$q$, NULL),
(271, $q$59726336-8344-4584-a455-c34ed4e730f9$q$, 55, $q$A$q$, $q$2 koin$q$, NULL, false, $q$2026-12-08 23:34:08.162$q$, $q$2026-12-08 23:34:08.162$q$, NULL),
(272, $q$40f8cc29-df97-41d2-9b68-5cff66916538$q$, 55, $q$B$q$, $q$3 koin$q$, NULL, true, $q$2026-12-08 23:34:08.162$q$, $q$2026-12-08 23:34:08.162$q$, NULL),
(273, $q$265cce8b-c15d-43c1-9055-f589439e3034$q$, 55, $q$C$q$, $q$4 koin$q$, NULL, false, $q$2026-12-08 23:34:08.162$q$, $q$2026-12-08 23:34:08.162$q$, NULL),
(274, $q$0e04928c-0e93-46d0-8d53-ccb0d0cf7c91$q$, 55, $q$D$q$, $q$5 koin$q$, NULL, false, $q$2026-12-08 23:34:08.162$q$, $q$2026-12-08 23:34:08.162$q$, NULL),
(275, $q$45945f76-238e-4402-875a-fc0defa15205$q$, 55, $q$E$q$, $q$6 koin$q$, NULL, false, $q$2026-12-08 23:34:08.162$q$, $q$2026-12-08 23:34:08.162$q$, NULL),
(276, $q$e42b1136-417e-45be-9e72-ed411093005f$q$, 56, $q$A$q$, $q$1$q$, NULL, false, $q$2026-12-08 23:34:08.192$q$, $q$2026-12-08 23:34:08.192$q$, NULL),
(277, $q$9a79ed06-10e7-420f-91cf-1258735b475c$q$, 56, $q$B$q$, $q$2$q$, NULL, true, $q$2026-12-08 23:34:08.192$q$, $q$2026-12-08 23:34:08.192$q$, NULL),
(278, $q$0407cb90-d6f2-424a-acfa-8183f63397d2$q$, 56, $q$C$q$, $q$3$q$, NULL, false, $q$2026-12-08 23:34:08.192$q$, $q$2026-12-08 23:34:08.192$q$, NULL),
(279, $q$769ec58e-73c8-4813-9109-07a24e229309$q$, 56, $q$D$q$, $q$4$q$, NULL, false, $q$2026-12-08 23:34:08.192$q$, $q$2026-12-08 23:34:08.192$q$, NULL),
(280, $q$2115ad9c-a470-4d62-9a06-15d7e4254a69$q$, 56, $q$E$q$, $q$6$q$, NULL, false, $q$2026-12-08 23:34:08.192$q$, $q$2026-12-08 23:34:08.192$q$, NULL),
(281, $q$e6c936a2-1728-4941-bfa1-a7d43a8051fe$q$, 57, $q$A$q$, $q$95$q$, NULL, false, $q$2026-12-08 23:34:08.209$q$, $q$2026-12-08 23:34:08.209$q$, NULL),
(282, $q$780fd437-d54d-4fc4-b8f2-f0dea42574ce$q$, 57, $q$B$q$, $q$100$q$, NULL, true, $q$2026-12-08 23:34:08.209$q$, $q$2026-12-08 23:34:08.209$q$, NULL),
(283, $q$2fe8969d-2ddc-4d2b-8f9b-a0b2e7f0246a$q$, 57, $q$C$q$, $q$112$q$, NULL, false, $q$2026-12-08 23:34:08.209$q$, $q$2026-12-08 23:34:08.209$q$, NULL),
(284, $q$bf97be2f-5e72-48ff-9f3d-23c49f5e1cc9$q$, 57, $q$D$q$, $q$113$q$, NULL, false, $q$2026-12-08 23:34:08.209$q$, $q$2026-12-08 23:34:08.209$q$, NULL),
(285, $q$1d19e2dd-00c9-40db-ad80-2be546fee4fe$q$, 57, $q$E$q$, $q$125$q$, NULL, false, $q$2026-12-08 23:34:08.209$q$, $q$2026-12-08 23:34:08.209$q$, NULL),
(286, $q$a6ce73c2-19e3-4f47-b403-5d47e9c96448$q$, 58, $q$A$q$, $q$84$q$, NULL, false, $q$2026-12-08 23:34:08.227$q$, $q$2026-12-08 23:34:08.227$q$, NULL),
(287, $q$f7b9e97b-5664-4683-b3c3-3cbd50f1d1d5$q$, 58, $q$B$q$, $q$110$q$, NULL, false, $q$2026-12-08 23:34:08.227$q$, $q$2026-12-08 23:34:08.227$q$, NULL),
(288, $q$dacccc45-d821-42ce-ba07-f9e3e101457d$q$, 58, $q$C$q$, $q$120$q$, NULL, true, $q$2026-12-08 23:34:08.227$q$, $q$2026-12-08 23:34:08.227$q$, NULL),
(289, $q$eee015af-497b-4327-93a2-667d83b2a62e$q$, 58, $q$D$q$, $q$210$q$, NULL, false, $q$2026-12-08 23:34:08.227$q$, $q$2026-12-08 23:34:08.227$q$, NULL),
(290, $q$fa7d2021-c7a0-439e-ab5e-d7549f2f1367$q$, 58, $q$E$q$, $q$330$q$, NULL, false, $q$2026-12-08 23:34:08.227$q$, $q$2026-12-08 23:34:08.227$q$, NULL),
(291, $q$2d34d970-54e0-4913-9bb2-f30e9bef908e$q$, 59, $q$A$q$, $q$24 kartu$q$, NULL, false, $q$2026-12-08 23:34:08.255$q$, $q$2026-12-08 23:34:08.255$q$, NULL),
(292, $q$a7c720f9-0e23-46d9-a555-0f288ee715b2$q$, 59, $q$B$q$, $q$25 kartu$q$, NULL, false, $q$2026-12-08 23:34:08.255$q$, $q$2026-12-08 23:34:08.255$q$, NULL),
(293, $q$9e054673-68eb-4997-9b4d-ab2af2cade96$q$, 59, $q$C$q$, $q$26 kartu$q$, NULL, true, $q$2026-12-08 23:34:08.255$q$, $q$2026-12-08 23:34:08.255$q$, NULL),
(294, $q$07ae7c31-8733-446f-a43f-2dd717bfda29$q$, 59, $q$D$q$, $q$27 kartu$q$, NULL, false, $q$2026-12-08 23:34:08.255$q$, $q$2026-12-08 23:34:08.255$q$, NULL),
(295, $q$14e4fe64-50ec-4b92-8dc9-3a12cc9b4eed$q$, 59, $q$E$q$, $q$50 kartu$q$, NULL, false, $q$2026-12-08 23:34:08.255$q$, $q$2026-12-08 23:34:08.255$q$, NULL),
(296, $q$a12bdfd5-f736-4ed5-9ff0-c89b1c130c10$q$, 60, $q$A$q$, $q$27$q$, NULL, false, $q$2026-12-08 23:34:08.269$q$, $q$2026-12-08 23:34:08.269$q$, NULL),
(297, $q$169a2b59-3e59-4081-a823-3e7cfe771874$q$, 60, $q$B$q$, $q$30$q$, NULL, false, $q$2026-12-08 23:34:08.269$q$, $q$2026-12-08 23:34:08.269$q$, NULL),
(298, $q$d1dc0cd5-5530-4a91-b2cb-3bf67b396e42$q$, 60, $q$C$q$, $q$36$q$, NULL, true, $q$2026-12-08 23:34:08.269$q$, $q$2026-12-08 23:34:08.269$q$, NULL),
(299, $q$9b4cdd2a-448e-4598-ad73-1e7dddba7b0f$q$, 60, $q$D$q$, $q$40$q$, NULL, false, $q$2026-12-08 23:34:08.269$q$, $q$2026-12-08 23:34:08.269$q$, NULL),
(300, $q$95b830d5-d6eb-4241-aedc-f1a07481ed06$q$, 60, $q$E$q$, $q$45$q$, NULL, false, $q$2026-12-08 23:34:08.269$q$, $q$2026-12-08 23:34:08.269$q$, NULL);
SELECT setval(pg_get_serial_sequence('"tryout_options"','id'), (SELECT MAX(id) FROM "tryout_options"));

-- user_lesson_progresses (38)
INSERT INTO "user_lesson_progresses" ("id", "uuid", "user_id", "lesson_id", "is_completed", "last_watched_second", "completed_at", "created_at", "updated_at") VALUES
(1, $q$5d35a6c7-03e6-43f8-98c7-4e98a754e5b4$q$, 2, 1, true, 840, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:05.996$q$, $q$2026-12-08 23:34:05.996$q$),
(2, $q$17affa17-315b-45a8-96b1-1a0743864212$q$, 2, 2, true, 860, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.016$q$, $q$2026-12-08 23:34:06.016$q$),
(3, $q$24a2585a-fc6e-4248-ad67-64f9c8942dad$q$, 2, 3, true, 780, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.029$q$, $q$2026-12-08 23:34:06.029$q$),
(4, $q$7637e655-f1fb-4931-92f4-a73b732e6cc4$q$, 2, 4, true, 720, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.046$q$, $q$2026-12-08 23:34:06.046$q$),
(5, $q$e7834af9-2e98-4e57-97e4-fa986be13775$q$, 2, 13, true, 780, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.061$q$, $q$2026-12-08 23:34:06.061$q$),
(6, $q$496d11e9-570c-44a8-97da-caf9f7b1106a$q$, 2, 15, true, 900, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.082$q$, $q$2026-12-08 23:34:06.082$q$),
(7, $q$33379cf3-caa0-4965-b9dd-50b49c4cf0fb$q$, 2, 16, false, 420, NULL, $q$2026-12-08 23:34:06.099$q$, $q$2026-12-08 23:34:06.099$q$),
(8, $q$c115862b-842c-4118-9f67-1e5eb3fbbdd5$q$, 2, 29, true, 960, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.111$q$, $q$2026-12-08 23:34:06.111$q$),
(9, $q$2f15aba6-e747-47e2-b89b-3813ec440ca8$q$, 2, 30, true, 1020, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.126$q$, $q$2026-12-08 23:34:06.126$q$),
(10, $q$4777ac4b-ff73-410c-8d52-0a9a05aecd1c$q$, 2, 35, true, 780, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.141$q$, $q$2026-12-08 23:34:06.141$q$),
(11, $q$fa6385e0-e103-4696-9070-eefbbb455c45$q$, 3, 1, true, 840, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.156$q$, $q$2026-12-08 23:34:06.156$q$),
(12, $q$4b060f34-cda4-49b1-8a9c-2f60f8a1f33b$q$, 3, 2, true, 860, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.172$q$, $q$2026-12-08 23:34:06.172$q$),
(13, $q$cef243f7-80f4-468f-9c81-d5a6fbfde592$q$, 3, 17, true, 780, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.188$q$, $q$2026-12-08 23:34:06.188$q$),
(14, $q$c89cf360-4e1c-425c-b3b4-4cb1820e6c58$q$, 3, 18, true, 840, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.206$q$, $q$2026-12-08 23:34:06.206$q$),
(15, $q$64b634b1-3503-46a5-9a8c-d6b32cf9d0e2$q$, 3, 25, true, 720, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.222$q$, $q$2026-12-08 23:34:06.222$q$),
(16, $q$0c1ad38f-5d68-447e-b052-3db697f36250$q$, 3, 26, true, 780, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.240$q$, $q$2026-12-08 23:34:06.240$q$),
(17, $q$761d8792-8874-40ac-ae16-c7e4e290a6fa$q$, 3, 27, true, 840, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.254$q$, $q$2026-12-08 23:34:06.254$q$),
(18, $q$ef880578-56b2-40cb-ae35-afc8b91af5d8$q$, 3, 43, true, 960, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.271$q$, $q$2026-12-08 23:34:06.271$q$),
(19, $q$80b309fb-29c7-4f25-b28e-d3c8eab700e3$q$, 3, 45, true, 780, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.289$q$, $q$2026-12-08 23:34:06.289$q$),
(20, $q$0a1c7227-d826-4948-8b56-21f846a17dcf$q$, 3, 46, true, 960, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.307$q$, $q$2026-12-08 23:34:06.307$q$),
(21, $q$776cd349-d8f0-4100-9c91-9dfb9cd88310$q$, 1, 1, true, 840, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.322$q$, $q$2026-12-08 23:34:06.322$q$),
(22, $q$3fcd3f2d-aab6-4282-950b-699ffc5eebef$q$, 1, 18, true, 840, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.336$q$, $q$2026-12-08 23:34:06.336$q$),
(23, $q$81eec268-7463-4e2f-89af-388dc80b4702$q$, 1, 30, true, 960, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.351$q$, $q$2026-12-08 23:34:06.351$q$),
(24, $q$f6bbe978-b3f6-49b3-8046-fd12cda0bd3a$q$, 1, 54, true, 1080, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.368$q$, $q$2026-12-08 23:34:06.368$q$),
(25, $q$75cc9b3e-a9ab-4bf4-bfee-de04db134743$q$, 4, 13, true, 780, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.390$q$, $q$2026-12-08 23:34:06.390$q$),
(26, $q$3cf6603f-69d5-4ad8-89db-c0ce5dd5dc30$q$, 4, 14, true, 840, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.408$q$, $q$2026-12-08 23:34:06.408$q$),
(27, $q$d2fd302b-772d-469c-977c-c45776ae5b5c$q$, 4, 8, true, 900, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.425$q$, $q$2026-12-08 23:34:06.425$q$),
(28, $q$be254ff1-b82b-4101-94de-6bbb8569e83d$q$, 5, 5, true, 780, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.447$q$, $q$2026-12-08 23:34:06.447$q$),
(29, $q$6fab2bb2-72a0-47a8-a1db-2f12989a47f3$q$, 5, 9, true, 780, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.465$q$, $q$2026-12-08 23:34:06.465$q$),
(30, $q$4b7857f7-178d-443e-8d10-5fa87e0a91a8$q$, 5, 11, true, 840, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.483$q$, $q$2026-12-08 23:34:06.483$q$),
(31, $q$2b77593f-a454-4ca0-8508-788decb410cd$q$, 6, 37, true, 960, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.499$q$, $q$2026-12-08 23:34:06.499$q$),
(32, $q$f332d93c-215a-4e72-911b-2c53a2144b79$q$, 6, 39, true, 900, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.514$q$, $q$2026-12-08 23:34:06.514$q$),
(33, $q$981f8e1c-9f11-472e-b2c9-a5bf16b0e3a7$q$, 10, 53, true, 960, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.530$q$, $q$2026-12-08 23:34:06.530$q$),
(34, $q$5295d386-2853-4cff-a337-1509ed1df24a$q$, 10, 54, true, 1200, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.550$q$, $q$2026-12-08 23:34:06.550$q$),
(35, $q$363f689d-117b-4a98-908e-64d2ef7a5d31$q$, 10, 56, true, 1140, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.567$q$, $q$2026-12-08 23:34:06.567$q$),
(36, $q$f321870a-2b5c-4056-b870-95c2955c95bf$q$, 9, 49, true, 840, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.582$q$, $q$2026-12-08 23:34:06.582$q$),
(37, $q$6fcd8778-44ef-4825-bf04-053da4c4050f$q$, 11, 43, true, 960, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.594$q$, $q$2026-12-08 23:34:06.594$q$),
(38, $q$0b2c785a-7ccd-41eb-b19e-72be968da175$q$, 12, 29, true, 900, $q$2026-12-08 23:34:02.685$q$, $q$2026-12-08 23:34:06.612$q$, $q$2026-12-08 23:34:06.612$q$);
SELECT setval(pg_get_serial_sequence('"user_lesson_progresses"','id'), (SELECT MAX(id) FROM "user_lesson_progresses"));

-- user_tryout_attempts (56)
INSERT INTO "user_tryout_attempts" ("id", "uuid", "user_id", "package_id", "status", "total_score", "total_correct", "total_wrong", "started_at", "finished_at", "created_at", "updated_at") VALUES
(1, $q$405cee39-f6b4-43b2-a0f9-a9a9ed933bc1$q$, 3, 1, $q$EVALUATED$q$, 15.1, 10, 0, $q$2026-12-08 22:42:02.685$q$, $q$2026-12-08 23:08:02.685$q$, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$),
(2, $q$b3da6e35-3799-478b-90ee-af9c9d70c4ad$q$, 10, 1, $q$EVALUATED$q$, 13.2, 9, 1, $q$2026-12-08 22:36:02.685$q$, $q$2026-12-08 23:05:02.685$q$, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$),
(3, $q$58f6dae1-95df-497c-a5cb-91f4e54bd759$q$, 6, 1, $q$EVALUATED$q$, 13.5, 9, 1, $q$2026-12-08 22:32:02.685$q$, $q$2026-12-08 23:03:02.685$q$, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$),
(4, $q$fdd3b57a-4f26-48ad-b02c-2a5788fd69a8$q$, 2, 1, $q$EVALUATED$q$, 12.4, 8, 2, $q$2026-12-08 22:26:02.685$q$, $q$2026-12-08 23:00:02.685$q$, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$),
(5, $q$8bdf0567-c722-4e7d-99aa-61a04dde3528$q$, 7, 1, $q$EVALUATED$q$, 12.2, 8, 2, $q$2026-12-08 22:20:02.685$q$, $q$2026-12-08 22:57:02.685$q$, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$),
(6, $q$892ece41-c559-43b3-9953-bc602bfca207$q$, 5, 1, $q$EVALUATED$q$, 10.4, 7, 3, $q$2026-12-08 22:12:02.685$q$, $q$2026-12-08 22:53:02.685$q$, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$),
(7, $q$c0a0f3b6-a529-4ae0-a472-43a58727d380$q$, 8, 1, $q$EVALUATED$q$, 9.3, 6, 4, $q$2026-12-08 22:08:02.685$q$, $q$2026-12-08 22:51:02.685$q$, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$),
(8, $q$da65600a-a594-4bb0-ac67-79247b15daa6$q$, 11, 1, $q$EVALUATED$q$, 7.3, 5, 5, $q$2026-12-08 22:00:02.685$q$, $q$2026-12-08 22:47:02.685$q$, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$),
(9, $q$8562f46a-54de-4ecd-9063-15219ef18ce6$q$, 12, 1, $q$EVALUATED$q$, 10.9, 7, 3, $q$2026-12-08 22:10:02.685$q$, $q$2026-12-08 22:52:02.685$q$, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$),
(10, $q$5b2ba3cb-b50a-49b9-ac0c-d84ca96b29b2$q$, 3, 2, $q$EVALUATED$q$, 14.8, 10, 0, $q$2026-12-08 22:27:02.685$q$, $q$2026-12-08 22:53:02.685$q$, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$),
(11, $q$c8aad59c-a4f5-4307-b4c1-ae8ea692cd2d$q$, 10, 2, $q$EVALUATED$q$, 13.2, 9, 1, $q$2026-12-08 22:21:02.685$q$, $q$2026-12-08 22:50:02.685$q$, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$),
(12, $q$a3b52cb2-3b63-4f18-acb8-274d992d5d78$q$, 6, 2, $q$EVALUATED$q$, 13.2, 9, 1, $q$2026-12-08 22:17:02.685$q$, $q$2026-12-08 22:48:02.685$q$, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$),
(13, $q$d8e0e15b-2084-40a7-8950-e64a6a04b660$q$, 2, 2, $q$EVALUATED$q$, 12.1, 8, 2, $q$2026-12-08 22:11:02.685$q$, $q$2026-12-08 22:45:02.685$q$, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$),
(14, $q$445ad1ac-a6eb-4907-beab-9928e443c6df$q$, 4, 2, $q$EVALUATED$q$, 10.4, 7, 3, $q$2026-12-08 22:01:02.685$q$, $q$2026-12-08 22:40:02.685$q$, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$),
(15, $q$05623077-420a-4e68-aec0-4245e3d4125d$q$, 5, 2, $q$EVALUATED$q$, 10.2, 7, 3, $q$2026-12-08 21:57:02.685$q$, $q$2026-12-08 22:38:02.685$q$, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$),
(16, $q$36e071ac-6d3f-46c1-a7b1-3e8061c98840$q$, 9, 2, $q$EVALUATED$q$, 9, 6, 4, $q$2026-12-08 21:49:02.685$q$, $q$2026-12-08 22:34:02.685$q$, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$),
(17, $q$a321ab9b-7f02-4417-b73a-fc14eb841874$q$, 11, 2, $q$EVALUATED$q$, 7.3, 5, 5, $q$2026-12-08 21:45:02.685$q$, $q$2026-12-08 22:32:02.685$q$, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$),
(18, $q$4660e497-2e17-4e22-b670-8e1dbd92d4dc$q$, 1, 2, $q$EVALUATED$q$, 12, 8, 2, $q$2026-12-08 22:23:02.685$q$, $q$2026-12-08 22:51:02.685$q$, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$),
(19, $q$8675cd81-75fd-4e8d-9453-8eda088a6444$q$, 3, 3, $q$EVALUATED$q$, 14.4, 10, 0, $q$2026-12-08 22:12:02.685$q$, $q$2026-12-08 22:38:02.685$q$, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$),
(20, $q$90923326-0204-4072-b4ee-6bc0d3e0d225$q$, 10, 3, $q$EVALUATED$q$, 12.9, 9, 1, $q$2026-12-08 22:06:02.685$q$, $q$2026-12-08 22:35:02.685$q$, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$),
(21, $q$ca71e61c-2192-49b4-9842-1abc2d96e119$q$, 6, 3, $q$EVALUATED$q$, 13.1, 9, 1, $q$2026-12-08 22:02:02.685$q$, $q$2026-12-08 22:33:02.685$q$, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$),
(22, $q$d6cf692c-8a52-4809-b823-6be409902356$q$, 2, 3, $q$EVALUATED$q$, 11.6, 8, 2, $q$2026-12-08 21:56:02.685$q$, $q$2026-12-08 22:30:02.685$q$, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$),
(23, $q$b0344a06-af34-4568-a45a-8806c8ad0aeb$q$, 7, 3, $q$EVALUATED$q$, 11.4, 8, 2, $q$2026-12-08 21:50:02.685$q$, $q$2026-12-08 22:27:02.685$q$, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$),
(24, $q$9f3a721e-0d40-4a8d-a9e0-f9999613253b$q$, 4, 3, $q$EVALUATED$q$, 9.8, 7, 3, $q$2026-12-08 21:46:02.685$q$, $q$2026-12-08 22:25:02.685$q$, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$),
(25, $q$b99365ec-f804-430b-bf46-d357cedc4c44$q$, 8, 3, $q$EVALUATED$q$, 8.8, 6, 4, $q$2026-12-08 21:38:02.685$q$, $q$2026-12-08 22:21:02.685$q$, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$),
(26, $q$12adccb7-38d0-4a95-abc6-26e421730706$q$, 9, 3, $q$EVALUATED$q$, 8.8, 6, 4, $q$2026-12-08 21:34:02.685$q$, $q$2026-12-08 22:19:02.685$q$, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$),
(27, $q$240c50de-27d0-44a8-8988-801804d2a90b$q$, 12, 3, $q$EVALUATED$q$, 10.2, 7, 3, $q$2026-12-08 21:40:02.685$q$, $q$2026-12-08 22:22:02.685$q$, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$),
(28, $q$3f654c94-fa51-4f53-b70b-c918de492770$q$, 1, 3, $q$EVALUATED$q$, 11.6, 8, 2, $q$2026-12-08 22:08:02.685$q$, $q$2026-12-08 22:36:02.685$q$, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$),
(29, $q$b55b4bd1-126f-44d7-a267-f563553ab4b6$q$, 3, 4, $q$EVALUATED$q$, 16.4, 10, 0, $q$2026-12-08 21:57:02.685$q$, $q$2026-12-08 22:23:02.685$q$, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$),
(30, $q$b11b5edb-48ec-4b68-b69f-6d6713a3fef2$q$, 10, 4, $q$EVALUATED$q$, 14.8, 9, 1, $q$2026-12-08 21:51:02.685$q$, $q$2026-12-08 22:20:02.685$q$, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$),
(31, $q$c9f6bae2-e830-497b-b89f-92ef6ddd4038$q$, 6, 4, $q$EVALUATED$q$, 14.7, 9, 1, $q$2026-12-08 21:47:02.685$q$, $q$2026-12-08 22:18:02.685$q$, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$),
(32, $q$a65bb1cf-4b43-4bc3-b87b-aa42b4899a73$q$, 2, 4, $q$EVALUATED$q$, 13.1, 8, 2, $q$2026-12-08 21:41:02.685$q$, $q$2026-12-08 22:15:02.685$q$, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$),
(33, $q$88b7d8f3-c361-42c3-8eec-88d571928362$q$, 7, 4, $q$EVALUATED$q$, 13.1, 8, 2, $q$2026-12-08 21:35:02.685$q$, $q$2026-12-08 22:12:02.685$q$, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$),
(34, $q$a5bba57e-4b26-45a7-98e7-6e77c640b45a$q$, 5, 4, $q$EVALUATED$q$, 11.4, 7, 3, $q$2026-12-08 21:27:02.685$q$, $q$2026-12-08 22:08:02.685$q$, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$),
(35, $q$af2ce49a-e4d4-4219-be14-1a07877a2eef$q$, 8, 4, $q$EVALUATED$q$, 9.7, 6, 4, $q$2026-12-08 21:23:02.685$q$, $q$2026-12-08 22:06:02.685$q$, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$),
(36, $q$41d6b63f-ab10-49e0-bd1d-3cb64970530d$q$, 11, 4, $q$EVALUATED$q$, 8.2, 5, 5, $q$2026-12-08 21:15:02.685$q$, $q$2026-12-08 22:02:02.685$q$, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$),
(37, $q$f45d283a-bed2-481b-a38f-d47d73a13694$q$, 12, 4, $q$EVALUATED$q$, 11.6, 7, 3, $q$2026-12-08 21:25:02.685$q$, $q$2026-12-08 22:07:02.685$q$, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$),
(38, $q$6f2e63d3-227c-4fd6-a17b-c1b9f519b0b7$q$, 3, 5, $q$EVALUATED$q$, 15.2, 10, 0, $q$2026-12-08 21:42:02.685$q$, $q$2026-12-08 22:08:02.685$q$, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$),
(39, $q$fe43d9d5-24a3-4ec6-a64d-502ea094a434$q$, 10, 5, $q$EVALUATED$q$, 13.8, 9, 1, $q$2026-12-08 21:36:02.685$q$, $q$2026-12-08 22:05:02.685$q$, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$),
(40, $q$85c1de6e-efa7-498c-b917-89af49c8662d$q$, 6, 5, $q$EVALUATED$q$, 13.6, 9, 1, $q$2026-12-08 21:32:02.685$q$, $q$2026-12-08 22:03:02.685$q$, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$),
(41, $q$f1efc742-10e7-405c-9f2a-1f397edaab54$q$, 2, 5, $q$EVALUATED$q$, 12.2, 8, 2, $q$2026-12-08 21:26:02.685$q$, $q$2026-12-08 22:00:02.685$q$, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$),
(42, $q$02765817-1d21-41c0-b3df-15b377a312bd$q$, 4, 5, $q$EVALUATED$q$, 10.7, 7, 3, $q$2026-12-08 21:16:02.685$q$, $q$2026-12-08 21:55:02.685$q$, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$),
(43, $q$c46a7ff7-cfcb-40e8-948b-33791fe539a6$q$, 5, 5, $q$EVALUATED$q$, 10.6, 7, 3, $q$2026-12-08 21:12:02.685$q$, $q$2026-12-08 21:53:02.685$q$, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$),
(44, $q$6d2c3117-c7d7-4d81-a46d-578f2c7638b7$q$, 9, 5, $q$EVALUATED$q$, 9, 6, 4, $q$2026-12-08 21:04:02.685$q$, $q$2026-12-08 21:49:02.685$q$, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$),
(45, $q$572ed5d8-efc0-426e-bef9-9fc76c732899$q$, 11, 5, $q$EVALUATED$q$, 7.6, 5, 5, $q$2026-12-08 21:00:02.685$q$, $q$2026-12-08 21:47:02.685$q$, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$),
(46, $q$7e32ed30-a965-4bc2-b938-1ad5fe83a0c7$q$, 1, 5, $q$EVALUATED$q$, 12.2, 8, 2, $q$2026-12-08 21:38:02.685$q$, $q$2026-12-08 22:06:02.685$q$, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$),
(47, $q$31c7b505-d419-450c-a203-9b199f0f1ec9$q$, 3, 6, $q$EVALUATED$q$, 17.3, 10, 0, $q$2026-12-08 21:27:02.685$q$, $q$2026-12-08 21:53:02.685$q$, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$),
(48, $q$9f4c6d0c-5397-416e-b5e9-604669646e8a$q$, 10, 6, $q$EVALUATED$q$, 15.5, 9, 1, $q$2026-12-08 21:21:02.685$q$, $q$2026-12-08 21:50:02.685$q$, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$),
(49, $q$d8e0037a-9b73-4cd5-a688-a6d0f9d22187$q$, 6, 6, $q$EVALUATED$q$, 15.6, 9, 1, $q$2026-12-08 21:17:02.685$q$, $q$2026-12-08 21:48:02.685$q$, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$),
(50, $q$b054c062-7f50-4f80-ae7d-606eb5b67160$q$, 2, 6, $q$EVALUATED$q$, 14.1, 8, 2, $q$2026-12-08 21:11:02.685$q$, $q$2026-12-08 21:45:02.685$q$, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$);
INSERT INTO "user_tryout_attempts" ("id", "uuid", "user_id", "package_id", "status", "total_score", "total_correct", "total_wrong", "started_at", "finished_at", "created_at", "updated_at") VALUES
(51, $q$409f73f7-897e-45a0-830b-4d59c3824e7d$q$, 7, 6, $q$EVALUATED$q$, 13.8, 8, 2, $q$2026-12-08 21:05:02.685$q$, $q$2026-12-08 21:42:02.685$q$, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$),
(52, $q$7fdc5806-81d2-4936-b474-a68837c65705$q$, 4, 6, $q$EVALUATED$q$, 11.8, 7, 3, $q$2026-12-08 21:01:02.685$q$, $q$2026-12-08 21:40:02.685$q$, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$),
(53, $q$f6965170-8906-4af8-b6a7-f7a55b36263d$q$, 8, 6, $q$EVALUATED$q$, 10.4, 6, 4, $q$2026-12-08 20:53:02.685$q$, $q$2026-12-08 21:36:02.685$q$, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$),
(54, $q$72b5d6ed-1a6c-4462-81d4-092c66167f84$q$, 9, 6, $q$EVALUATED$q$, 10.3, 6, 4, $q$2026-12-08 20:49:02.685$q$, $q$2026-12-08 21:34:02.685$q$, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$),
(55, $q$c5c34015-462c-47fd-8ec9-b43dac94f47b$q$, 12, 6, $q$EVALUATED$q$, 12.2, 7, 3, $q$2026-12-08 20:55:02.685$q$, $q$2026-12-08 21:37:02.685$q$, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$),
(56, $q$cf7b81aa-862d-4add-be37-94bef82642bb$q$, 1, 6, $q$EVALUATED$q$, 13.9, 8, 2, $q$2026-12-08 21:23:02.685$q$, $q$2026-12-08 21:51:02.685$q$, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$);
SELECT setval(pg_get_serial_sequence('"user_tryout_attempts"','id'), (SELECT MAX(id) FROM "user_tryout_attempts"));

-- user_tryout_answers (560)
INSERT INTO "user_tryout_answers" ("id", "uuid", "attempt_id", "question_id", "selected_option_id", "is_doubtful", "is_correct", "answered_at", "created_at", "updated_at") VALUES
(1, $q$1b0c69d5-b6fa-4026-ba5a-0fc22d25c6f8$q$, 1, 1, 2, false, true, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$),
(2, $q$bd890414-01b4-4282-9671-9e1ca78753ae$q$, 1, 2, 8, false, true, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$),
(3, $q$99e3a522-6e4f-497e-906c-746b711f5702$q$, 1, 3, 14, false, true, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$),
(4, $q$31d0d2d7-91af-4da2-8fc2-d21eff1f3a3a$q$, 1, 4, 19, false, true, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$),
(5, $q$8a161bf0-62c8-4fe8-9c29-5b1ceec8478f$q$, 1, 5, 22, false, true, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$),
(6, $q$8c69b53a-58fe-4c3a-985d-1d58f3452b59$q$, 1, 6, 28, false, true, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$),
(7, $q$c3f59e57-7879-4ab0-9ca0-bbb5e65fce64$q$, 1, 7, 34, false, true, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$),
(8, $q$be682625-4705-4b01-930a-07756c6b9078$q$, 1, 8, 37, false, true, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$),
(9, $q$95dacf49-ca6c-426c-8cf7-fbe7b0bcc250$q$, 1, 9, 45, false, true, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$),
(10, $q$d4a38e6f-4c38-4e2f-b5b1-b244eba7414c$q$, 1, 10, 48, false, true, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$, $q$2026-12-08 23:34:08.303$q$),
(11, $q$eb8708e9-2782-410f-90e6-3a47d935aad8$q$, 2, 1, 2, false, true, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$),
(12, $q$39e677ce-e043-4758-a448-1821c33cfee9$q$, 2, 2, 8, false, true, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$),
(13, $q$937106d6-a370-49bd-968b-caa6fecab2b7$q$, 2, 3, 14, false, true, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$),
(14, $q$683bf947-f435-4552-bdcf-0cc8bfa09b19$q$, 2, 4, 19, false, true, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$),
(15, $q$02e34558-ca89-4382-a6a5-1aa19f3ee43c$q$, 2, 5, 22, false, true, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$),
(16, $q$ab1a5a8d-f1cd-43b8-8ed5-e0508c3f1ea8$q$, 2, 6, 28, false, true, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$),
(17, $q$e7e39c8c-0c63-4d67-83aa-c5c20383fa1e$q$, 2, 7, 34, false, true, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$),
(18, $q$25a6781e-c7ee-4a5b-b754-e19c3c4ae342$q$, 2, 8, 37, false, true, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$),
(19, $q$f5e581aa-71d1-4f95-adf1-141bc0fafbc0$q$, 2, 9, 41, false, false, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$),
(20, $q$2e5b783a-1c7c-43d8-8c9c-28fb0bf79366$q$, 2, 10, 48, false, true, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$, $q$2026-12-08 23:34:08.331$q$),
(21, $q$f9608f16-b08a-4d61-8cb5-c79c84680e96$q$, 3, 1, 2, false, true, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$),
(22, $q$36dff6a1-53fb-403c-b64f-8a2f546f25a3$q$, 3, 2, 8, false, true, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$),
(23, $q$76116b39-6a29-4962-91fe-8768d2f09ab8$q$, 3, 3, 14, false, true, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$),
(24, $q$ede1b163-9107-48b0-8ea9-89d9f28d7d28$q$, 3, 4, 19, false, true, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$),
(25, $q$86a45fa3-a00d-419c-b7ff-c5c8c81c6b6e$q$, 3, 5, 22, false, true, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$),
(26, $q$4ef4bb27-8641-44e2-b2c9-af4eb9101544$q$, 3, 6, 28, false, true, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$),
(27, $q$14a5cfee-85c6-404d-95f4-bdd5871060cc$q$, 3, 7, 34, false, true, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$),
(28, $q$925bb813-196e-4ed5-b9f4-f043304b9e43$q$, 3, 8, 36, false, false, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$),
(29, $q$2e4209be-cfd4-4a65-bced-976e7ba0562d$q$, 3, 9, 45, false, true, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$),
(30, $q$9a75bcbd-327c-4c6c-aa29-f0b7059d0603$q$, 3, 10, 48, false, true, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$, $q$2026-12-08 23:34:08.360$q$),
(31, $q$6bc2a195-0d8b-4339-a515-1ff973a862db$q$, 4, 1, 2, false, true, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$),
(32, $q$1b149509-f10b-4a0d-ada0-0b2e3f14acc6$q$, 4, 2, 8, false, true, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$),
(33, $q$f6507fa0-dd3f-4b0a-b212-8fe2c9ba8b8d$q$, 4, 3, 14, false, true, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$),
(34, $q$e952621e-bd51-45db-a8a1-bec8f3679a9e$q$, 4, 4, 19, false, true, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$),
(35, $q$1a4ed076-a900-4eb6-96e1-db32863e93e4$q$, 4, 5, 22, false, true, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$),
(36, $q$4d57a967-2e92-430d-98a9-9d700e63724f$q$, 4, 6, 26, false, false, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$),
(37, $q$26675274-2d0e-4353-b447-35c9e65dfbb0$q$, 4, 7, 31, false, false, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$),
(38, $q$7cddbaf2-cf89-44ac-8e91-6efad4d7bbaa$q$, 4, 8, 37, false, true, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$),
(39, $q$db5d78e4-f8d4-4ae9-9e2c-79e8c6a30cd4$q$, 4, 9, 45, false, true, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$),
(40, $q$1b45898e-ba89-4c70-979a-80608507e58a$q$, 4, 10, 48, false, true, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$, $q$2026-12-08 23:34:08.389$q$),
(41, $q$8977adf4-d76e-4d4e-bbaf-f84095f56cf0$q$, 5, 1, 2, false, true, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$),
(42, $q$d5de1fb8-459c-40ca-bd42-09cffced38a9$q$, 5, 2, 8, false, true, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$),
(43, $q$4f51c5a5-4269-46e7-b739-f363d1b4e0ff$q$, 5, 3, 14, false, true, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$),
(44, $q$29b6209d-8b89-40db-8922-957090aa301a$q$, 5, 4, 19, false, true, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$),
(45, $q$52942bb1-2443-4022-b738-fd079e2427bc$q$, 5, 5, 21, false, false, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$),
(46, $q$2f9bda02-d65f-4747-ae63-0c530c5bdcc9$q$, 5, 6, 26, false, false, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$),
(47, $q$74fee305-5493-46ba-9638-79a3a96631bf$q$, 5, 7, 34, false, true, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$),
(48, $q$cd8b25e8-cc67-41ea-92de-0521bfbb33f6$q$, 5, 8, 37, false, true, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$),
(49, $q$ade89c92-a7f6-464f-95ab-738ffa9050b5$q$, 5, 9, 45, false, true, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$),
(50, $q$38be1a9b-92e9-4bbb-a072-eaf07d46c651$q$, 5, 10, 48, false, true, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$, $q$2026-12-08 23:34:08.416$q$);
INSERT INTO "user_tryout_answers" ("id", "uuid", "attempt_id", "question_id", "selected_option_id", "is_doubtful", "is_correct", "answered_at", "created_at", "updated_at") VALUES
(51, $q$d2145ab8-2b70-4da2-a1d4-a9d537cdac4a$q$, 6, 1, 2, false, true, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$),
(52, $q$790ffcda-f12f-4464-aa47-dbac98c58afe$q$, 6, 2, 8, false, true, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$),
(53, $q$81672d73-1bef-4b33-b042-8441b2e2c89d$q$, 6, 3, 11, false, false, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$),
(54, $q$8df9998b-47bf-4d0c-b258-50285246f74f$q$, 6, 4, 16, false, false, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$),
(55, $q$e4d2cb9b-a6b2-4fea-a6d8-85c3907ed9dd$q$, 6, 5, 21, false, false, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$),
(56, $q$82431c52-e7d9-4616-b4ac-9a9ffb45a326$q$, 6, 6, 28, false, true, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$),
(57, $q$10bc8fa4-346a-4239-9c0b-588bb2d9e32d$q$, 6, 7, 34, false, true, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$),
(58, $q$a7a1ae8d-1d20-4447-a4c5-6a5ca667a5bf$q$, 6, 8, 37, false, true, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$),
(59, $q$a5a1a1ed-3f11-49e1-ae68-f63890541965$q$, 6, 9, 45, false, true, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$),
(60, $q$b17193fc-0ab8-4821-ab86-bc5040d08c4b$q$, 6, 10, 48, false, true, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$, $q$2026-12-08 23:34:08.444$q$),
(61, $q$efb23f9d-5e8e-4dc8-8f9f-90d687febb7f$q$, 7, 1, 1, false, false, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$),
(62, $q$18e06ebb-adc9-48ad-8a8f-9c2ac22b9a25$q$, 7, 2, 6, false, false, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$),
(63, $q$fa86ab34-453c-4f1d-885c-00108087f953$q$, 7, 3, 11, false, false, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$),
(64, $q$7be0f80f-19be-40bd-bbe8-c0cc27516c2f$q$, 7, 4, 16, false, false, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$),
(65, $q$416e2cfe-98f0-49a4-9062-69c0469e8c5c$q$, 7, 5, 22, false, true, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$),
(66, $q$75028e9c-4e8f-415e-bfe2-20de5c0fae1a$q$, 7, 6, 28, false, true, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$),
(67, $q$a633ff58-583f-40a2-a809-7d195038b852$q$, 7, 7, 34, false, true, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$),
(68, $q$f7401958-f9a9-446c-9bda-c733adc5e1ee$q$, 7, 8, 37, false, true, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$),
(69, $q$719041a5-5b97-4d74-bf12-cf3abc85c5f3$q$, 7, 9, 45, false, true, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$),
(70, $q$1561a1e1-3be1-447a-9108-ba2860fafacc$q$, 7, 10, 48, false, true, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$, $q$2026-12-08 23:34:08.475$q$),
(71, $q$8f1c9122-a2bb-4b02-9c45-8c1dcd1da7f2$q$, 8, 1, 1, false, false, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$),
(72, $q$3a399cd7-9f31-4fa9-bf67-f993da99a28d$q$, 8, 2, 6, false, false, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$),
(73, $q$98ac2f69-bd3d-4a02-8f1c-e2953b57a2d1$q$, 8, 3, 11, false, false, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$),
(74, $q$d277a6c4-ddbd-456d-9dfd-31583841b009$q$, 8, 4, 19, false, true, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$),
(75, $q$d34f9703-fe1d-4359-bb72-9fb2e9c9db6f$q$, 8, 5, 22, false, true, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$),
(76, $q$e81207a8-4406-4836-88cb-74ffbfc27b63$q$, 8, 6, 28, false, true, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$),
(77, $q$3dab862f-758e-49c8-b02b-13aac14b1042$q$, 8, 7, 34, false, true, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$),
(78, $q$df797262-20a9-4124-8f3f-f76aa2701c15$q$, 8, 8, 37, false, true, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$),
(79, $q$dc4ec163-6984-45b2-89bf-d3fcd67b058d$q$, 8, 9, 41, false, false, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$),
(80, $q$b38acb40-c568-4d3c-b848-ac06113debc1$q$, 8, 10, 46, true, false, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$, $q$2026-12-08 23:34:08.501$q$),
(81, $q$e37e0042-8db3-44a2-84cb-cb7b00bc34e0$q$, 9, 1, 1, false, false, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$),
(82, $q$9055a246-e932-41bc-8875-2d91750dbbd9$q$, 9, 2, 6, false, false, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$),
(83, $q$431d3fff-6125-40fd-9be2-0c399a1ed961$q$, 9, 3, 14, false, true, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$),
(84, $q$9d968591-7743-41b3-aef9-a629434652ce$q$, 9, 4, 19, false, true, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$),
(85, $q$4b0e641d-d440-4f36-977f-3d812e2a0983$q$, 9, 5, 22, false, true, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$),
(86, $q$82f43a35-f3e4-47f2-9409-6120946dec7f$q$, 9, 6, 28, false, true, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$),
(87, $q$53622c86-94b8-4c73-8d73-83dbbe3ed7de$q$, 9, 7, 34, false, true, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$),
(88, $q$87b8b0f6-6a98-4367-8d78-94589e95a657$q$, 9, 8, 37, false, true, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$),
(89, $q$74e177a6-093b-4a2e-99dc-a7539be83cd0$q$, 9, 9, 45, false, true, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$),
(90, $q$e753bcb6-8c90-4d47-869e-8af81a5028d2$q$, 9, 10, 46, true, false, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$, $q$2026-12-08 23:34:08.530$q$),
(91, $q$32ac0761-b77d-4b6e-b51f-801ead2559c5$q$, 10, 11, 52, false, true, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$),
(92, $q$be332242-3cf6-47f3-87b5-491eda89d5b3$q$, 10, 12, 58, false, true, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$),
(93, $q$069fabfb-a681-49a4-9858-883f01c561c0$q$, 10, 13, 62, false, true, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$),
(94, $q$59d3ce6a-3d81-4acb-90ea-883ff2907556$q$, 10, 14, 67, false, true, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$),
(95, $q$5e163e21-0fcb-4d8c-a43a-5a5caa12b6ee$q$, 10, 15, 73, false, true, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$),
(96, $q$d55cc063-f5cc-4c96-8918-abcefc5a2cb4$q$, 10, 16, 77, false, true, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$),
(97, $q$289b0f62-7175-4b74-aad8-0966b9deb8ce$q$, 10, 17, 83, false, true, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$),
(98, $q$d688bb8c-d174-4c66-a096-5268975c2dc4$q$, 10, 18, 87, false, true, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$),
(99, $q$e650fdc9-7edf-4e15-b700-3e233a846a93$q$, 10, 19, 93, false, true, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$),
(100, $q$6e4cb321-6cad-4cf2-835d-919690917056$q$, 10, 20, 97, false, true, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$, $q$2026-12-08 23:34:08.547$q$);
INSERT INTO "user_tryout_answers" ("id", "uuid", "attempt_id", "question_id", "selected_option_id", "is_doubtful", "is_correct", "answered_at", "created_at", "updated_at") VALUES
(101, $q$aebd680b-9fbe-4acd-ba42-def23ead6e9e$q$, 11, 11, 52, false, true, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$),
(102, $q$804a2800-d39a-4ebe-b758-c4f49d17e84e$q$, 11, 12, 58, false, true, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$),
(103, $q$70f0b02b-fc8d-46ec-8698-4f0fd536b486$q$, 11, 13, 62, false, true, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$),
(104, $q$36127ce7-c07d-40fb-bb9a-5e612997bff9$q$, 11, 14, 67, false, true, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$),
(105, $q$45c70c5c-83c8-4ea3-b3e0-e397c99664bc$q$, 11, 15, 73, false, true, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$),
(106, $q$10dacb72-e307-4be6-bf73-cc54e700599e$q$, 11, 16, 77, false, true, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$),
(107, $q$6b3dbf23-a102-499a-bb7d-bae11af4f1d8$q$, 11, 17, 83, false, true, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$),
(108, $q$b67fcd7f-642a-4059-9662-a4e7aa71b4a5$q$, 11, 18, 87, false, true, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$),
(109, $q$32ec805a-e39b-4f90-8943-ee067d5b4b25$q$, 11, 19, 91, false, false, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$),
(110, $q$d9dfbf2f-4142-4e40-b0b1-9122408e75bd$q$, 11, 20, 97, false, true, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$, $q$2026-12-08 23:34:08.571$q$),
(111, $q$7a541206-635a-48ac-ab3f-dd6dd0274b41$q$, 12, 11, 52, false, true, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$),
(112, $q$4a82b38f-4122-4d82-b3c6-f4aab3bc426f$q$, 12, 12, 58, false, true, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$),
(113, $q$c21e1c40-8d27-4f21-9b05-4432ef2d03b1$q$, 12, 13, 62, false, true, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$),
(114, $q$edc4e40a-6c1f-4756-a213-44bc7fda0fa8$q$, 12, 14, 67, false, true, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$),
(115, $q$ac93fb44-f436-46f9-bfbb-bca5eeec62cb$q$, 12, 15, 73, false, true, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$),
(116, $q$872f555d-06e9-4553-97be-89f522406d16$q$, 12, 16, 77, false, true, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$),
(117, $q$00f5a557-a18d-4f4e-8f5b-7bdb6445e40c$q$, 12, 17, 83, false, true, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$),
(118, $q$bbc6a025-827f-447e-84e6-c2542d5bb693$q$, 12, 18, 86, false, false, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$),
(119, $q$046399a9-0dea-4451-bba5-a0a33ba88e9e$q$, 12, 19, 93, false, true, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$),
(120, $q$ec1fbebd-fd93-421c-97dc-454fa69433ce$q$, 12, 20, 97, false, true, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$, $q$2026-12-08 23:34:08.598$q$),
(121, $q$a1b7b3fc-d710-433c-9d51-63c18dd0eb9f$q$, 13, 11, 52, false, true, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$),
(122, $q$1ddab90c-b3b2-4ca1-8df4-77ebb1073b2c$q$, 13, 12, 58, false, true, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$),
(123, $q$d7033dd5-5051-4b49-aacf-fe7a7ff10fb7$q$, 13, 13, 62, false, true, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$),
(124, $q$86aa443d-ee35-467e-95e0-01de71b1c408$q$, 13, 14, 67, false, true, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$),
(125, $q$cd830ae5-1f6c-485b-8bc5-7b96605b0fee$q$, 13, 15, 73, false, true, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$),
(126, $q$3c5148f7-6ae0-4dec-8684-774a549d85aa$q$, 13, 16, 76, false, false, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$),
(127, $q$2bce3ff9-4260-4318-986a-68a1e78db307$q$, 13, 17, 81, false, false, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$),
(128, $q$d461188b-32fd-4c15-8f2d-18c836b53bde$q$, 13, 18, 87, false, true, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$),
(129, $q$c2fa72ce-ec3a-448f-93f2-574791a2b9db$q$, 13, 19, 93, false, true, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$),
(130, $q$bfe9a511-ed08-47d9-8eec-4200d5fe5c72$q$, 13, 20, 97, false, true, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$, $q$2026-12-08 23:34:08.625$q$),
(131, $q$ad25406d-777a-4ca0-8614-139cbedd25d3$q$, 14, 11, 52, false, true, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$),
(132, $q$3c87b746-41b9-41b1-9952-11fa18ec1a0e$q$, 14, 12, 58, false, true, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$),
(133, $q$d3ecbcd9-086a-420b-ab1f-cdd973b7ab1b$q$, 14, 13, 62, false, true, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$),
(134, $q$94b7d00d-cfd3-4917-adc6-8be92191cd8e$q$, 14, 14, 66, false, false, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$),
(135, $q$118e0949-c03a-4447-9fe5-60593125d7b1$q$, 14, 15, 71, false, false, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$),
(136, $q$7c71e62d-2a65-4a94-9d3d-582824215237$q$, 14, 16, 76, false, false, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$),
(137, $q$d92f3fa1-3674-46b7-91f6-9cefdbf8634a$q$, 14, 17, 83, false, true, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$),
(138, $q$e643c7d3-c977-4284-92cd-8068948312b5$q$, 14, 18, 87, false, true, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$),
(139, $q$9f872244-0ed1-4f0c-b175-57d8e77b74cf$q$, 14, 19, 93, false, true, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$),
(140, $q$4e707571-b1d9-4a2a-a95f-55d800285855$q$, 14, 20, 97, false, true, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$, $q$2026-12-08 23:34:08.644$q$),
(141, $q$39f2f632-3131-4c4d-a45d-e6ec4c26e9f0$q$, 15, 11, 52, false, true, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$),
(142, $q$e9754b1e-7875-41f6-b84e-ab015408f65f$q$, 15, 12, 58, false, true, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$),
(143, $q$6ad4e5df-83aa-466a-a2ef-dcf8960c3f1e$q$, 15, 13, 61, false, false, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$),
(144, $q$07bbe3e8-f455-45ef-934a-82d37a46a9a0$q$, 15, 14, 66, false, false, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$),
(145, $q$42906c59-c27c-42bd-9e98-679e11ca2bb0$q$, 15, 15, 71, false, false, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$),
(146, $q$e25fb85f-0622-4d90-bf82-af63faa25fb0$q$, 15, 16, 77, false, true, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$),
(147, $q$e7fc4f0c-eeec-4224-8506-ce69a50dd57a$q$, 15, 17, 83, false, true, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$),
(148, $q$fa57c945-f91c-45fa-8d13-99c34c0595e6$q$, 15, 18, 87, false, true, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$),
(149, $q$03fc211c-7634-4e21-a315-4722b966f477$q$, 15, 19, 93, false, true, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$),
(150, $q$4755badc-ed5b-473b-a311-01d30ccad49a$q$, 15, 20, 97, false, true, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$, $q$2026-12-08 23:34:08.666$q$);
INSERT INTO "user_tryout_answers" ("id", "uuid", "attempt_id", "question_id", "selected_option_id", "is_doubtful", "is_correct", "answered_at", "created_at", "updated_at") VALUES
(151, $q$a742a973-cb4b-4f5d-aeb3-06681c995985$q$, 16, 11, 51, false, false, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$),
(152, $q$18190fe9-a5c3-41c8-81ca-5f4b9a17b361$q$, 16, 12, 56, false, false, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$),
(153, $q$10cffca0-3f45-4563-88b8-58841c25e961$q$, 16, 13, 61, false, false, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$),
(154, $q$c8a0a19f-1a97-416d-a0d0-d91eaa9cec87$q$, 16, 14, 66, false, false, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$),
(155, $q$5f5f89c3-8f9a-4ef6-af73-31396bf5eda8$q$, 16, 15, 73, false, true, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$),
(156, $q$eb9ce1d2-fbdb-4afd-b91e-22e410e255ac$q$, 16, 16, 77, false, true, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$),
(157, $q$e2a0c43f-5c4c-4855-883c-5409545d1656$q$, 16, 17, 83, false, true, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$),
(158, $q$da246409-2d71-4697-be19-ca0536867c25$q$, 16, 18, 87, false, true, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$),
(159, $q$ef3febc0-eef0-4f74-a12a-c8f4adb1f7eb$q$, 16, 19, 93, false, true, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$),
(160, $q$5b239bdc-0c9e-492f-9214-a4311f360d24$q$, 16, 20, 97, false, true, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$, $q$2026-12-08 23:34:08.692$q$),
(161, $q$7ece69a1-ceb5-47dc-a3a8-79c8c56f4efe$q$, 17, 11, 51, false, false, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$),
(162, $q$7ab6b48d-b4cd-4e6b-a6d4-49b26f5f084f$q$, 17, 12, 56, false, false, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$),
(163, $q$70b987f3-c79a-4d79-a771-fa1370cb436f$q$, 17, 13, 61, false, false, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$),
(164, $q$25ef1719-cce3-4eeb-8aa0-ded2a08bd5e0$q$, 17, 14, 67, false, true, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$),
(165, $q$47363179-921d-4fcb-b8cc-c7a5c31b61bd$q$, 17, 15, 73, false, true, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$),
(166, $q$c87e4469-2673-480e-89cd-e94ac034364b$q$, 17, 16, 77, false, true, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$),
(167, $q$770039ef-923b-4a95-b1f3-dbe3d561f2d0$q$, 17, 17, 83, false, true, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$),
(168, $q$4a0b6b70-52cc-4523-a7dc-e052a1aa35d0$q$, 17, 18, 87, false, true, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$),
(169, $q$74afe25b-9c2b-4133-8ffd-d73256272e10$q$, 17, 19, 91, false, false, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$),
(170, $q$c7571f5c-021c-454a-a6a9-5f113ffd9ad4$q$, 17, 20, 96, true, false, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$, $q$2026-12-08 23:34:08.719$q$),
(171, $q$119dcca3-99a8-4ed8-951a-d8d84a468f62$q$, 18, 11, 51, false, false, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$),
(172, $q$b238de59-e85e-4d91-b9f5-fcc7c3e97d67$q$, 18, 12, 56, false, false, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$),
(173, $q$059ec5c2-748b-4a71-9b51-9ac5de2c0d72$q$, 18, 13, 62, false, true, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$),
(174, $q$88abb8d6-fb0b-4545-886a-3f57e3cc56ff$q$, 18, 14, 67, false, true, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$),
(175, $q$7d9fc70f-01fc-4b45-961e-ea88e96709fa$q$, 18, 15, 73, false, true, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$),
(176, $q$8c55eaef-dab8-492e-ad9c-5827a8adca24$q$, 18, 16, 77, false, true, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$),
(177, $q$1533a9a7-29ec-4a02-9c7e-4a7c0260641a$q$, 18, 17, 83, false, true, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$),
(178, $q$f9132e0f-575f-4cdc-8149-d572f0a43cd3$q$, 18, 18, 87, false, true, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$),
(179, $q$ad5ee283-07d4-4ab4-98ae-44da902b8728$q$, 18, 19, 93, false, true, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$),
(180, $q$8ece2bf8-dee5-4a67-bf4e-f345e72caff0$q$, 18, 20, 97, false, true, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$, $q$2026-12-08 23:34:08.742$q$),
(181, $q$078d600c-8ea0-4bd3-bc5b-f2393838a21d$q$, 19, 21, 102, false, true, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$),
(182, $q$7a77079f-cf9d-498a-afc0-9f4a64b35e73$q$, 19, 22, 106, false, true, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$),
(183, $q$49d7c936-cb8a-4fa5-849a-de7b7e4a96e3$q$, 19, 23, 114, false, true, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$),
(184, $q$176887ed-bf23-43cc-9393-a33f7f3e9473$q$, 19, 24, 118, false, true, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$),
(185, $q$490ae0c0-2c78-4cff-b8c3-ddfa64a39322$q$, 19, 25, 122, false, true, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$),
(186, $q$bafcb952-07d3-4e9e-bc30-c38836ee14ac$q$, 19, 26, 128, false, true, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$),
(187, $q$1cbff6b7-d028-45a5-9e7a-cd4f3eee14f3$q$, 19, 27, 133, false, true, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$),
(188, $q$6bac8b18-60e9-49f2-aa43-ddc49c067cee$q$, 19, 28, 139, false, true, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$),
(189, $q$ab33665f-0e06-4eb9-8c6e-0216ab9e9f76$q$, 19, 29, 142, false, true, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$),
(190, $q$c83c710a-cc43-42bd-a609-a4c12395c064$q$, 19, 30, 149, false, true, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$, $q$2026-12-08 23:34:08.770$q$),
(191, $q$e77373be-45d1-4c49-9e0b-3243208a8cbe$q$, 20, 21, 102, false, true, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$),
(192, $q$3c1feadb-453c-49e6-a8db-9149ac18d28d$q$, 20, 22, 106, false, true, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$),
(193, $q$581293a4-eaa1-44a5-ab22-565a83b5c8cb$q$, 20, 23, 114, false, true, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$),
(194, $q$3d3b47ea-60e2-4649-8cdc-fb7872d97872$q$, 20, 24, 118, false, true, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$),
(195, $q$7b5e5026-1cc6-40a1-b460-366d9d44f416$q$, 20, 25, 122, false, true, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$),
(196, $q$dc1d0143-4b72-4140-ac6b-cc351e2c669b$q$, 20, 26, 128, false, true, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$),
(197, $q$2957dd94-4365-4b08-b2af-5cf95c6b4944$q$, 20, 27, 133, false, true, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$),
(198, $q$4e289076-44fb-4f64-8742-0af8da61dd71$q$, 20, 28, 139, false, true, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$),
(199, $q$5f226fb5-44d2-4077-8f40-88ea9458589e$q$, 20, 29, 141, false, false, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$),
(200, $q$dcb7aef5-4bb8-48af-b327-4c5c79a20cac$q$, 20, 30, 149, false, true, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$, $q$2026-12-08 23:34:08.793$q$);
INSERT INTO "user_tryout_answers" ("id", "uuid", "attempt_id", "question_id", "selected_option_id", "is_doubtful", "is_correct", "answered_at", "created_at", "updated_at") VALUES
(201, $q$aad1e1c6-0f3c-4e92-90f6-a6f32fef291a$q$, 21, 21, 102, false, true, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$),
(202, $q$93d2a873-5ada-4db3-89fd-6d701c423de3$q$, 21, 22, 106, false, true, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$),
(203, $q$9c61d90d-a6e1-45b3-995b-65b7980747e6$q$, 21, 23, 114, false, true, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$),
(204, $q$b4ed3efe-a24a-41d2-9331-d643c03d231f$q$, 21, 24, 118, false, true, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$),
(205, $q$14e4a877-33fb-4b42-bd3a-f4be949f8104$q$, 21, 25, 122, false, true, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$),
(206, $q$d1053a83-49ee-4dae-9099-0b3ee380aef7$q$, 21, 26, 128, false, true, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$),
(207, $q$d14da342-9485-4e87-a7f3-c007198e0ab9$q$, 21, 27, 133, false, true, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$),
(208, $q$d4d872f2-49c1-4233-a03d-ecd78e860106$q$, 21, 28, 136, false, false, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$),
(209, $q$f6cbfdb9-eed3-4786-b815-a0855fbe4976$q$, 21, 29, 142, false, true, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$),
(210, $q$3bb924c7-11a3-49fe-b6c1-7f0217200219$q$, 21, 30, 149, false, true, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$, $q$2026-12-08 23:34:08.807$q$),
(211, $q$1b8c36ab-cd89-4c58-93dc-b07b401373aa$q$, 22, 21, 102, false, true, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$),
(212, $q$9f1dd3e3-dcfa-42bb-9b89-a3532419b674$q$, 22, 22, 106, false, true, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$),
(213, $q$11fb955d-cb57-410c-a2c6-eafa7fc9150f$q$, 22, 23, 114, false, true, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$),
(214, $q$5f59a9ad-7d80-4206-8a78-a84172e37ca5$q$, 22, 24, 118, false, true, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$),
(215, $q$41ddd2e8-4f9f-4d60-a685-c046aab279b4$q$, 22, 25, 122, false, true, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$),
(216, $q$8c44ecec-fb70-4464-9177-7b415f8b2bfe$q$, 22, 26, 126, false, false, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$),
(217, $q$f10c918c-341e-4954-a699-fa393e99d323$q$, 22, 27, 131, false, false, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$),
(218, $q$8bcbbf70-8f1e-43e7-bce0-1bb0ceca8987$q$, 22, 28, 139, false, true, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$),
(219, $q$c5b0d0eb-f4f8-473a-878f-0772ae8e48b9$q$, 22, 29, 142, false, true, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$),
(220, $q$eac8c183-adea-42eb-a91e-63ab3e5e2c31$q$, 22, 30, 149, false, true, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$, $q$2026-12-08 23:34:08.830$q$),
(221, $q$f9049d40-6eae-440f-8ed4-33e832c49a9e$q$, 23, 21, 102, false, true, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$),
(222, $q$e9fd45cb-6466-4b06-96e3-3556bcda85b5$q$, 23, 22, 106, false, true, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$),
(223, $q$1183d448-1685-4a94-90f6-cde90df3f8b4$q$, 23, 23, 114, false, true, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$),
(224, $q$82e33053-f257-442b-8ffb-67422a124a8a$q$, 23, 24, 118, false, true, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$),
(225, $q$207fd602-722e-4671-bf98-e188c9d905fb$q$, 23, 25, 121, false, false, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$),
(226, $q$25e6b85c-53fe-4ca8-918a-0a4a8fa058e2$q$, 23, 26, 126, false, false, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$),
(227, $q$09278d98-0920-41f1-846a-7c1a20e7d552$q$, 23, 27, 133, false, true, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$),
(228, $q$67a5eeed-7712-4d2f-981b-b160fd12877f$q$, 23, 28, 139, false, true, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$),
(229, $q$ee04adfc-a93d-484d-9569-16f41c363c1f$q$, 23, 29, 142, false, true, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$),
(230, $q$a29de82e-a9e6-4342-a476-740172bc04ab$q$, 23, 30, 149, false, true, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$, $q$2026-12-08 23:34:08.862$q$),
(231, $q$2f49d0e7-3053-441c-883f-b911a155f0d4$q$, 24, 21, 102, false, true, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$),
(232, $q$840743e6-d0c7-48a0-b0f2-1a3066757f7a$q$, 24, 22, 106, false, true, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$),
(233, $q$00d66013-eb0c-44bd-af9b-db6391aeb17a$q$, 24, 23, 111, false, false, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$),
(234, $q$0b3c88eb-adc4-49b5-8746-179244ebae04$q$, 24, 24, 116, false, false, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$),
(235, $q$d3693c06-d23a-4804-83be-e9aba06ab979$q$, 24, 25, 121, false, false, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$),
(236, $q$d1c64dd4-1118-4b02-a9e5-1fc3f112259a$q$, 24, 26, 128, false, true, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$),
(237, $q$19138098-3672-447d-b79e-ef2dad5fd080$q$, 24, 27, 133, false, true, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$),
(238, $q$2abc19d8-f685-40c4-939f-b442d94ff12c$q$, 24, 28, 139, false, true, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$),
(239, $q$0e0a4b6e-c070-4af7-9912-557848ee31a0$q$, 24, 29, 142, false, true, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$),
(240, $q$53eb95d7-b380-42a5-a1f6-d0e6efbfe1d7$q$, 24, 30, 149, false, true, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$, $q$2026-12-08 23:34:08.897$q$),
(241, $q$89cfb031-ec00-45c7-bbfd-3361628a0da8$q$, 25, 21, 101, false, false, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$),
(242, $q$3af77a1f-48a4-45c4-aa9e-aa00babaab23$q$, 25, 22, 107, false, false, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$),
(243, $q$5f680930-b5dd-4544-8f7d-a0732df25f72$q$, 25, 23, 111, false, false, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$),
(244, $q$ff74f97f-62b8-45b5-a005-86fe5f885619$q$, 25, 24, 116, false, false, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$),
(245, $q$2738b41a-8352-4690-9906-636ae5147c77$q$, 25, 25, 122, false, true, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$),
(246, $q$2d21edb9-c883-4a55-9182-b23305d4d4ac$q$, 25, 26, 128, false, true, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$),
(247, $q$ef38b3da-56da-4116-94c0-fd4bd207438e$q$, 25, 27, 133, false, true, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$),
(248, $q$bd426571-56b8-43c5-a07e-32bcb7cba8fb$q$, 25, 28, 139, false, true, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$),
(249, $q$f4357c62-27b2-44f1-8d16-7cd77110f772$q$, 25, 29, 142, false, true, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$),
(250, $q$90a5b11c-446d-4c81-8773-3cb1cb0ab90e$q$, 25, 30, 149, false, true, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$, $q$2026-12-08 23:34:08.931$q$);
INSERT INTO "user_tryout_answers" ("id", "uuid", "attempt_id", "question_id", "selected_option_id", "is_doubtful", "is_correct", "answered_at", "created_at", "updated_at") VALUES
(251, $q$4f887e50-4d1b-4fa3-a066-72c8d1cc2f15$q$, 26, 21, 101, false, false, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$),
(252, $q$2eb12e5d-471f-4b4c-8bea-8bf8c33c9749$q$, 26, 22, 107, false, false, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$),
(253, $q$0f38df75-a614-4bc6-b2c7-9a4c14e43b07$q$, 26, 23, 111, false, false, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$),
(254, $q$98c66dff-070d-428a-9617-cc85f9237e42$q$, 26, 24, 118, false, true, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$),
(255, $q$37399bc7-b3e0-4bc1-b017-5f281913039c$q$, 26, 25, 122, false, true, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$),
(256, $q$ab588e2b-f64d-4a83-b033-e3ea100cef01$q$, 26, 26, 128, false, true, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$),
(257, $q$40373c1f-9397-4c7d-abbe-c8c0f609f1c2$q$, 26, 27, 133, false, true, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$),
(258, $q$85f19c01-8e09-42a6-8dcd-6e265edfb121$q$, 26, 28, 139, false, true, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$),
(259, $q$afac8286-1f62-4a12-ab52-436c1b9d50dc$q$, 26, 29, 142, false, true, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$),
(260, $q$8fa10131-04ff-4880-8c9b-b2e9d34d9677$q$, 26, 30, 146, true, false, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$, $q$2026-12-08 23:34:08.960$q$),
(261, $q$08aa5c7e-9c88-42e1-91c5-56bf334e855f$q$, 27, 21, 101, false, false, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$),
(262, $q$af3001be-fb82-4f53-aa2b-80e35e11188b$q$, 27, 22, 107, false, false, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$),
(263, $q$85c2d232-018e-47c3-bf60-c9254ad6df82$q$, 27, 23, 114, false, true, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$),
(264, $q$7cb1d6fe-5ee1-4a8f-861d-824dfb2604f6$q$, 27, 24, 118, false, true, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$),
(265, $q$d4a5fdd2-91e8-433d-9f81-da39663572fd$q$, 27, 25, 122, false, true, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$),
(266, $q$1a345225-aeba-4ec7-94ff-bf3d3dd894e2$q$, 27, 26, 128, false, true, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$),
(267, $q$e80128cf-c6d1-4401-a84b-d6e809acf101$q$, 27, 27, 133, false, true, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$),
(268, $q$23a53bf7-5426-40da-9d7f-cdb3324ff3c8$q$, 27, 28, 139, false, true, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$),
(269, $q$ea7dac14-930a-4fce-a4da-d223d2977732$q$, 27, 29, 142, false, true, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$),
(270, $q$b554899a-a5f1-42d4-823b-a84ab02a2688$q$, 27, 30, 146, true, false, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$, $q$2026-12-08 23:34:08.990$q$),
(271, $q$089f7692-7f8a-4bdd-a9e8-19ff2b60e2bc$q$, 28, 21, 101, false, false, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$),
(272, $q$568e7963-4873-42be-8a5f-e22d2ec638e9$q$, 28, 22, 106, false, true, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$),
(273, $q$c367fdc6-b8d1-41fb-8689-6e893fd55566$q$, 28, 23, 114, false, true, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$),
(274, $q$bb69da32-d39c-411b-a4e6-3389a630fe20$q$, 28, 24, 118, false, true, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$),
(275, $q$28574352-8deb-4eb5-8d37-560402d2ae89$q$, 28, 25, 122, false, true, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$),
(276, $q$0521e44c-ce9f-4f66-a3fb-c6467ee038cb$q$, 28, 26, 128, false, true, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$),
(277, $q$95cfde67-6320-4642-88a1-cdf41e22c36b$q$, 28, 27, 133, false, true, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$),
(278, $q$6c4fade4-57b1-4005-a272-10ad632558b0$q$, 28, 28, 139, false, true, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$),
(279, $q$461aca00-4bdc-4b69-ac4c-8c4a8e3a7133$q$, 28, 29, 142, false, true, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$),
(280, $q$01f94ab5-9617-4dac-a30d-c4f89c4916b9$q$, 28, 30, 146, true, false, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$, $q$2026-12-08 23:34:09.016$q$),
(281, $q$ffe8335e-4809-46df-bb7b-ca3851ca0d56$q$, 29, 31, 154, false, true, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$),
(282, $q$f0820303-0b94-4322-9304-5d3f2a4f3f97$q$, 29, 32, 157, false, true, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$),
(283, $q$0f95fe6f-30d1-41ca-9fd4-446aa8121d01$q$, 29, 33, 164, false, true, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$),
(284, $q$7fe4ba9e-6b7b-4836-85e4-9853f00493e0$q$, 29, 34, 169, false, true, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$),
(285, $q$4e47a5a6-0b70-4eb2-a1a0-3f8a8083f046$q$, 29, 35, 173, false, true, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$),
(286, $q$061e1724-6d6b-481b-b5bf-df87e80cacf4$q$, 29, 36, 177, false, true, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$),
(287, $q$c1f40c9f-deba-4faa-9868-342519744098$q$, 29, 37, 183, false, true, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$),
(288, $q$402d575e-0b50-4f43-9df3-2998af9a9813$q$, 29, 38, 186, false, true, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$),
(289, $q$e673c0e6-a15b-44c9-b8c4-d9e67e3ddb20$q$, 29, 39, 192, false, true, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$),
(290, $q$f1948a86-3c3f-4203-aedc-20bf465c1dad$q$, 29, 40, 198, false, true, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$, $q$2026-12-08 23:34:09.033$q$),
(291, $q$99d3ea28-9596-410a-b85c-4b9f21d5e3a6$q$, 30, 31, 154, false, true, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$),
(292, $q$05cf6ab1-0573-4d83-9729-04bd88f95609$q$, 30, 32, 157, false, true, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$),
(293, $q$19c1cab8-5f4e-436f-8deb-aee5d148ac00$q$, 30, 33, 164, false, true, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$),
(294, $q$4842e40e-653b-4528-9083-6d918951012e$q$, 30, 34, 169, false, true, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$),
(295, $q$f351bb90-d62a-479f-9506-b47f95c893b7$q$, 30, 35, 173, false, true, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$),
(296, $q$0dbd7067-915f-4113-be69-4f1065fdf09e$q$, 30, 36, 177, false, true, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$),
(297, $q$3ba56743-d08a-4145-9ced-b32f00c49dd2$q$, 30, 37, 183, false, true, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$),
(298, $q$53798b8f-3952-4e68-862f-365a54a47a0d$q$, 30, 38, 186, false, true, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$),
(299, $q$463a8f91-1670-4ef2-86f6-4abee878f451$q$, 30, 39, 191, false, false, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$),
(300, $q$a05f4a72-8a28-4581-b6c7-93f73cff47a4$q$, 30, 40, 198, false, true, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$, $q$2026-12-08 23:34:09.048$q$);
INSERT INTO "user_tryout_answers" ("id", "uuid", "attempt_id", "question_id", "selected_option_id", "is_doubtful", "is_correct", "answered_at", "created_at", "updated_at") VALUES
(301, $q$97f3ec03-0798-49f3-82fb-40d875de3242$q$, 31, 31, 154, false, true, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$),
(302, $q$3b705123-615a-459d-869f-9234c0219d4f$q$, 31, 32, 157, false, true, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$),
(303, $q$e16aff1b-e1df-499a-9d41-0ee18f3df5f2$q$, 31, 33, 164, false, true, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$),
(304, $q$beb5db52-f2cc-4759-af37-eb4e57f263c2$q$, 31, 34, 169, false, true, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$),
(305, $q$d6702b04-d3f8-4b08-b0d3-917bbddd7642$q$, 31, 35, 173, false, true, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$),
(306, $q$9d47a004-0671-4a27-920e-eebc4752dad4$q$, 31, 36, 177, false, true, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$),
(307, $q$2a2e37f8-80b8-40ca-9c74-8bbfe705a0ba$q$, 31, 37, 183, false, true, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$),
(308, $q$934dc425-657e-48ba-8c92-6ab9410f1ece$q$, 31, 38, 187, false, false, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$),
(309, $q$3d1f1bea-e045-43a0-a6f2-5ff463e37a67$q$, 31, 39, 192, false, true, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$),
(310, $q$dc331916-dfe7-468b-a0b6-bc281269ad5e$q$, 31, 40, 198, false, true, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$, $q$2026-12-08 23:34:09.077$q$),
(311, $q$a16195dd-3421-4b31-a2e8-b07fa5f0e805$q$, 32, 31, 154, false, true, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$),
(312, $q$124aec64-af2e-4293-a6a8-be1356493e58$q$, 32, 32, 157, false, true, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$),
(313, $q$85bdcab2-eb2e-41d9-a01f-a3565216fe87$q$, 32, 33, 164, false, true, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$),
(314, $q$e561950b-87cf-4950-aefe-1764599c26e0$q$, 32, 34, 169, false, true, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$),
(315, $q$bc780fe6-76e4-4bd8-90fd-f009ba50d96b$q$, 32, 35, 173, false, true, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$),
(316, $q$f79b8227-88ce-4212-8083-a8e23a031d76$q$, 32, 36, 176, false, false, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$),
(317, $q$8a9e6394-a122-4c86-86ec-24b7f214fa2d$q$, 32, 37, 181, false, false, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$),
(318, $q$60465bea-86e4-433c-a2e3-a2369edcdc22$q$, 32, 38, 186, false, true, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$),
(319, $q$7d7c02c3-51e4-44f1-91ef-a0b055df37c4$q$, 32, 39, 192, false, true, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$),
(320, $q$6f3d46c4-6948-4815-8510-7ef1f3950c41$q$, 32, 40, 198, false, true, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$, $q$2026-12-08 23:34:09.094$q$),
(321, $q$5c52af95-7903-4736-bb59-b56a6ef070c3$q$, 33, 31, 154, false, true, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$),
(322, $q$f7eaaa9b-e449-4a2d-b317-2597956e1bf4$q$, 33, 32, 157, false, true, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$),
(323, $q$f80ef775-28ea-4fc3-a050-67f01258d030$q$, 33, 33, 164, false, true, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$),
(324, $q$239b8b97-87ad-44ff-aa9a-3a3f76d7e2ed$q$, 33, 34, 169, false, true, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$),
(325, $q$1f7cff08-39da-493a-973f-49b3b79fff89$q$, 33, 35, 171, false, false, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$),
(326, $q$4d1b6920-9f7a-4312-968f-e8f7635acabd$q$, 33, 36, 176, false, false, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$),
(327, $q$184789f4-3382-410d-811b-1a4a8c65192f$q$, 33, 37, 183, false, true, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$),
(328, $q$d41688b4-c121-4db9-a065-78efbfd90ded$q$, 33, 38, 186, false, true, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$),
(329, $q$28f5db4b-de52-4c08-9f5b-45f138636500$q$, 33, 39, 192, false, true, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$),
(330, $q$f5f01428-b849-41f9-98a9-9be125792149$q$, 33, 40, 198, false, true, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$, $q$2026-12-08 23:34:09.128$q$),
(331, $q$5cdd0c62-f2f2-4f71-bbac-910daeb181e8$q$, 34, 31, 154, false, true, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$),
(332, $q$0e519d43-ddca-4cdf-bddd-651da0665f28$q$, 34, 32, 157, false, true, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$),
(333, $q$82026dfe-1649-482e-bda9-0e08cd962568$q$, 34, 33, 161, false, false, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$),
(334, $q$6a3b370a-bde9-4c4e-9317-b04d4db80c61$q$, 34, 34, 166, false, false, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$),
(335, $q$ff4a889f-a2c6-4d26-b9f8-a156bfaf2458$q$, 34, 35, 171, false, false, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$),
(336, $q$767732cd-3c64-421e-bb35-a9ce4efc6674$q$, 34, 36, 177, false, true, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$),
(337, $q$02a03d92-7850-4e61-9d65-4f8f9f950f72$q$, 34, 37, 183, false, true, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$),
(338, $q$6af0d3c6-dacb-461f-8dfd-8d851413fdd2$q$, 34, 38, 186, false, true, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$),
(339, $q$3599eee1-2fc7-4aa5-bfea-1182918155de$q$, 34, 39, 192, false, true, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$),
(340, $q$a43d1dad-e554-411a-80f3-edf8e745cc42$q$, 34, 40, 198, false, true, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$, $q$2026-12-08 23:34:09.142$q$),
(341, $q$152143a0-cac9-4fb1-a3e7-f769e8ab3144$q$, 35, 31, 151, false, false, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$),
(342, $q$4196a569-4fac-45f0-9768-fc244eaf1943$q$, 35, 32, 156, false, false, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$),
(343, $q$4e1d0886-ea28-4a4c-8049-518b6b07f1b4$q$, 35, 33, 161, false, false, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$),
(344, $q$3d5aa807-edad-4012-ba17-6029b4ad951c$q$, 35, 34, 166, false, false, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$),
(345, $q$4113a395-d968-4370-8cb4-43c226158328$q$, 35, 35, 173, false, true, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$),
(346, $q$1c733a7e-aca8-49e4-b5db-25dc59f15e9c$q$, 35, 36, 177, false, true, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$),
(347, $q$68e02f17-2908-4bcf-9ee3-42cccffa1294$q$, 35, 37, 183, false, true, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$),
(348, $q$13d7cf23-ee95-4a28-ab91-0fd04321a479$q$, 35, 38, 186, false, true, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$),
(349, $q$73b38e39-61a1-4699-8665-fd9a482f34cf$q$, 35, 39, 192, false, true, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$),
(350, $q$d47db8c2-7ac6-4d4f-8c31-a1bebdfe0cb6$q$, 35, 40, 198, false, true, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$, $q$2026-12-08 23:34:09.183$q$);
INSERT INTO "user_tryout_answers" ("id", "uuid", "attempt_id", "question_id", "selected_option_id", "is_doubtful", "is_correct", "answered_at", "created_at", "updated_at") VALUES
(351, $q$44f13448-1d48-4a3e-bb79-97e07dd18f97$q$, 36, 31, 151, false, false, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$),
(352, $q$fecbb218-a4de-42cc-9e9d-42bf98c1433b$q$, 36, 32, 156, false, false, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$),
(353, $q$9354e636-8a56-4cb1-b9de-676782eea7ed$q$, 36, 33, 161, false, false, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$),
(354, $q$7db4ace6-8e62-41a7-94ff-55a5c05d12bb$q$, 36, 34, 169, false, true, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$),
(355, $q$d95cf63a-0c89-4eb8-8159-9a7d58c2b11c$q$, 36, 35, 173, false, true, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$),
(356, $q$9dfacd51-236c-4cb4-b59d-5a615444a6bf$q$, 36, 36, 177, false, true, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$),
(357, $q$76f70f63-3251-4243-b310-f810cc96a917$q$, 36, 37, 183, false, true, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$),
(358, $q$cc6e2f19-cf43-4a4a-8f09-9491a712f266$q$, 36, 38, 186, false, true, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$),
(359, $q$bc18904b-bf18-444b-8d47-a7a4f1e14282$q$, 36, 39, 191, false, false, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$),
(360, $q$33933060-b5eb-4ec6-90ae-2b1e929d39b5$q$, 36, 40, 196, true, false, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$, $q$2026-12-08 23:34:09.225$q$),
(361, $q$bc03a9b4-952c-47d1-aef3-346aef90f441$q$, 37, 31, 151, false, false, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$),
(362, $q$1e26f64e-add1-4f13-9944-a752c9839668$q$, 37, 32, 156, false, false, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$),
(363, $q$4c5b25ff-d8fe-4cad-b198-be7e6350bda6$q$, 37, 33, 164, false, true, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$),
(364, $q$58f6eba3-2193-493a-a4e8-808e0739c8fa$q$, 37, 34, 169, false, true, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$),
(365, $q$1f14e9ac-2387-4b8f-a4f0-24973a3f0828$q$, 37, 35, 173, false, true, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$),
(366, $q$7bea3128-c3eb-4a9d-abaa-f6522bc3d28f$q$, 37, 36, 177, false, true, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$),
(367, $q$bf0fa23a-a604-4738-8a50-705591853bf2$q$, 37, 37, 183, false, true, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$),
(368, $q$5c053986-6279-4bd9-a365-c3c905479575$q$, 37, 38, 186, false, true, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$),
(369, $q$fcd266a4-b244-4cf4-8fb2-f31c45e01c27$q$, 37, 39, 192, false, true, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$),
(370, $q$b52d066b-958e-4369-9919-33e222ad6520$q$, 37, 40, 196, true, false, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$, $q$2026-12-08 23:34:09.255$q$),
(371, $q$d75865db-d1bc-4d69-9e93-41c304dc1e59$q$, 38, 41, 204, false, true, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$),
(372, $q$7cf33ea2-5767-4a07-9298-1a08de8b353c$q$, 38, 42, 207, false, true, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$),
(373, $q$6bcebd51-43f7-4655-8711-1cd4e630681d$q$, 38, 43, 212, false, true, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$),
(374, $q$7a38a23e-5707-4cf7-afec-1e6b67ff25f0$q$, 38, 44, 218, false, true, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$),
(375, $q$c5cae9a1-9636-47d0-a279-f2eb3db3f88d$q$, 38, 45, 224, false, true, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$),
(376, $q$895f8ccb-0aa7-42d0-928c-55bc65b93132$q$, 38, 46, 228, false, true, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$),
(377, $q$6b027801-a52d-440b-83e6-f7498f7b661c$q$, 38, 47, 233, false, true, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$),
(378, $q$8b1d017c-942c-44e4-9774-0380eacbf592$q$, 38, 48, 239, false, true, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$),
(379, $q$442281b1-ac1b-42bd-8453-7a46159b1f93$q$, 38, 49, 241, false, true, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$),
(380, $q$940247ad-7caa-4294-a697-767c29b0b355$q$, 38, 50, 247, false, true, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$, $q$2026-12-08 23:34:09.279$q$),
(381, $q$f5a3658a-e33c-4c78-8e70-e80499873bc0$q$, 39, 41, 204, false, true, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$),
(382, $q$00d3633c-1ac2-4960-a347-19134a879645$q$, 39, 42, 207, false, true, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$),
(383, $q$aa8a62f5-3147-4b52-a203-564e2182b237$q$, 39, 43, 212, false, true, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$),
(384, $q$165380cc-7725-493b-9f3f-ba9a0fb17a8b$q$, 39, 44, 218, false, true, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$),
(385, $q$b7877b3d-8096-4c44-8f37-2e419d11f49f$q$, 39, 45, 224, false, true, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$),
(386, $q$1c3adfb1-3f28-48a1-ac8f-64354bcd34bb$q$, 39, 46, 228, false, true, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$),
(387, $q$02beb7a7-0317-40f3-9078-f27f660cec8a$q$, 39, 47, 233, false, true, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$),
(388, $q$ff732317-f48d-4f87-8821-6e8c874f1614$q$, 39, 48, 239, false, true, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$),
(389, $q$b0821813-ae0d-417f-a8e8-0323a1b06e94$q$, 39, 49, 242, false, false, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$),
(390, $q$6ea459bb-f93e-46cb-b0dd-97bc8c4f21bc$q$, 39, 50, 247, false, true, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$, $q$2026-12-08 23:34:09.292$q$),
(391, $q$4e5316b3-202d-478a-9c7f-6f8c216e4d6c$q$, 40, 41, 204, false, true, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$),
(392, $q$557f5239-d92a-4cd1-944c-af3061f0d8ff$q$, 40, 42, 207, false, true, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$),
(393, $q$54dcc149-38d1-4af5-acdd-5d6245f27a9d$q$, 40, 43, 212, false, true, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$),
(394, $q$7c9ab3bb-84ca-4682-a5dc-ef103442735c$q$, 40, 44, 218, false, true, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$),
(395, $q$5bd8c0d2-9dfc-4eee-aefb-75cf20d0d05e$q$, 40, 45, 224, false, true, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$),
(396, $q$fb5e45c0-c247-49d7-96ad-d43faa47878e$q$, 40, 46, 228, false, true, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$),
(397, $q$8391f055-c1b5-455a-aca2-236557a0dfda$q$, 40, 47, 233, false, true, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$),
(398, $q$f7a2abba-e3b3-499c-a841-45ecb59447c4$q$, 40, 48, 236, false, false, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$),
(399, $q$37e4375d-9c06-4878-b1b9-0779cf8087fd$q$, 40, 49, 241, false, true, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$),
(400, $q$72d260d0-41be-4da8-aafa-935fa3e9d1de$q$, 40, 50, 247, false, true, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$, $q$2026-12-08 23:34:09.310$q$);
INSERT INTO "user_tryout_answers" ("id", "uuid", "attempt_id", "question_id", "selected_option_id", "is_doubtful", "is_correct", "answered_at", "created_at", "updated_at") VALUES
(401, $q$6d47f5bb-b1f1-4a6a-8d62-7564141ee54c$q$, 41, 41, 204, false, true, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$),
(402, $q$3ec5f7d4-2e76-4d10-a89d-df50540ce55b$q$, 41, 42, 207, false, true, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$),
(403, $q$492f2d46-9aa5-4c46-994d-4bb273fcc249$q$, 41, 43, 212, false, true, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$),
(404, $q$7d079c31-44e6-49f9-aca6-d89b76b571a6$q$, 41, 44, 218, false, true, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$),
(405, $q$aed186d3-5e8b-41b1-b34a-375b943b36e7$q$, 41, 45, 224, false, true, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$),
(406, $q$b5a5c820-4948-4ed7-97cf-9be1369b7eed$q$, 41, 46, 226, false, false, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$),
(407, $q$58040fef-419f-4a2e-8e1c-5cf46dfe4bf2$q$, 41, 47, 231, false, false, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$),
(408, $q$64c11058-a919-4f9a-a528-967c040e5056$q$, 41, 48, 239, false, true, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$),
(409, $q$bb4b502a-8861-435f-a536-cc77465561a6$q$, 41, 49, 241, false, true, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$),
(410, $q$c32c12be-6490-4c4a-8a2e-7168396fb9cb$q$, 41, 50, 247, false, true, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$, $q$2026-12-08 23:34:09.341$q$),
(411, $q$cd88b9fd-b409-4a89-89d1-c32aab0e2bdd$q$, 42, 41, 204, false, true, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$),
(412, $q$679c85f2-1233-4600-9fb5-1121ddd5a20c$q$, 42, 42, 207, false, true, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$),
(413, $q$95b9a972-3246-45d3-a3a6-923ca220e4fa$q$, 42, 43, 212, false, true, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$),
(414, $q$a47c3ab7-24b4-4ee2-b433-90269ef157df$q$, 42, 44, 216, false, false, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$),
(415, $q$453478e3-ba9d-4a4c-8e74-fe2134a30e71$q$, 42, 45, 221, false, false, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$),
(416, $q$0f9aa432-32c3-4d59-bee7-52772d01e5bf$q$, 42, 46, 226, false, false, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$),
(417, $q$e0fa7d51-7fa5-491f-ae6a-a28cbde015c7$q$, 42, 47, 233, false, true, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$),
(418, $q$6c25f098-846a-4b55-98ab-77b4e9d34d5e$q$, 42, 48, 239, false, true, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$),
(419, $q$73691992-c467-4f54-b649-9a9d2822992d$q$, 42, 49, 241, false, true, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$),
(420, $q$e7c81eb7-a96a-4be2-a940-276f713604c4$q$, 42, 50, 247, false, true, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$, $q$2026-12-08 23:34:09.357$q$),
(421, $q$de3a383e-9d7f-450b-a87d-11b705fc708b$q$, 43, 41, 204, false, true, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$),
(422, $q$a1b98216-5320-44c0-992c-eaeeae3e8a45$q$, 43, 42, 207, false, true, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$),
(423, $q$2cdd2506-9bee-4356-b2f7-c755b2fad30c$q$, 43, 43, 211, false, false, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$),
(424, $q$6de62b4e-70e1-45c6-b0ba-d1873576f2da$q$, 43, 44, 216, false, false, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$),
(425, $q$dc7d6f82-b594-43f3-bc98-820ec55b11fd$q$, 43, 45, 221, false, false, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$),
(426, $q$72a35800-3bd6-48c7-a6d5-cdea00d71aee$q$, 43, 46, 228, false, true, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$),
(427, $q$f4974714-53b4-4d2b-88b1-8118718d67c7$q$, 43, 47, 233, false, true, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$),
(428, $q$3961c3ae-bbb7-4b66-9219-8219df8cb776$q$, 43, 48, 239, false, true, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$),
(429, $q$d7dcbb08-9b8c-41fd-9cd4-501a07c504a7$q$, 43, 49, 241, false, true, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$),
(430, $q$29e113b4-d6d5-4b46-814d-6025449f49b7$q$, 43, 50, 247, false, true, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$, $q$2026-12-08 23:34:09.380$q$),
(431, $q$0897480d-1dda-464f-b58a-0ef85b604151$q$, 44, 41, 201, false, false, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$),
(432, $q$1838f6e7-74c6-4863-affa-1fa3f584effe$q$, 44, 42, 206, false, false, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$),
(433, $q$50c61b49-d973-424d-b53b-caeaef5e6381$q$, 44, 43, 211, false, false, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$),
(434, $q$3bc42c86-8a13-4f18-9c1f-946918dfbded$q$, 44, 44, 216, false, false, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$),
(435, $q$57bdd979-8070-4ec2-98dd-c9b094f6b99f$q$, 44, 45, 224, false, true, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$),
(436, $q$6a41b4d9-df6b-42e8-b424-0334d6073dc6$q$, 44, 46, 228, false, true, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$),
(437, $q$a668405a-c8df-4027-8e64-d9445c41b65d$q$, 44, 47, 233, false, true, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$),
(438, $q$580a1811-32ee-46b1-abe1-b980448bada1$q$, 44, 48, 239, false, true, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$),
(439, $q$f11d6296-32e6-4cb7-8d4e-7f916808bec0$q$, 44, 49, 241, false, true, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$),
(440, $q$bd223f0d-91ca-4bc0-9a9f-6b24f29549dc$q$, 44, 50, 247, false, true, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$, $q$2026-12-08 23:34:09.404$q$),
(441, $q$9d473cc0-e940-4107-a92d-456772841a16$q$, 45, 41, 201, false, false, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$),
(442, $q$c2ea30ad-f66a-4dd8-ae8e-b4acafa7d12e$q$, 45, 42, 206, false, false, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$),
(443, $q$8d6c49f9-82de-4e9a-bb57-28e9b55c6540$q$, 45, 43, 211, false, false, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$),
(444, $q$9ef10175-f67f-4cd2-8c47-2396ba33f331$q$, 45, 44, 218, false, true, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$),
(445, $q$574ce9ba-c681-48d8-b678-eeaab9a3c29f$q$, 45, 45, 224, false, true, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$),
(446, $q$c8b630fa-05b6-4220-a1ed-51caf0afd823$q$, 45, 46, 228, false, true, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$),
(447, $q$07b516e5-9d6b-4382-aba8-9f76751d3898$q$, 45, 47, 233, false, true, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$),
(448, $q$b34a7241-9ec9-4b7c-9216-e8ad7c941fa9$q$, 45, 48, 239, false, true, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$),
(449, $q$1b0c8a20-da5c-42d9-ba28-12cca9f0bc92$q$, 45, 49, 242, false, false, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$),
(450, $q$bfebefe4-26d3-43c4-aacc-98fa91ee06dc$q$, 45, 50, 246, true, false, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$, $q$2026-12-08 23:34:09.431$q$);
INSERT INTO "user_tryout_answers" ("id", "uuid", "attempt_id", "question_id", "selected_option_id", "is_doubtful", "is_correct", "answered_at", "created_at", "updated_at") VALUES
(451, $q$72e38e86-0587-4fa2-bb4a-4214fd165e2e$q$, 46, 41, 201, false, false, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$),
(452, $q$c4c2d489-d318-43c7-9361-6901b86cdc00$q$, 46, 42, 206, false, false, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$),
(453, $q$bb6c5ad3-305a-46f9-bf1a-2b3d73fa65d6$q$, 46, 43, 212, false, true, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$),
(454, $q$1f252724-0054-4b89-9fb6-6321615ba98b$q$, 46, 44, 218, false, true, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$),
(455, $q$a3f0eb83-c738-485c-84fc-884b6adfe031$q$, 46, 45, 224, false, true, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$),
(456, $q$824ec2f9-1852-4c17-8c57-b6201ee7bef2$q$, 46, 46, 228, false, true, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$),
(457, $q$6ba8d114-95eb-4709-aa49-6689894c06d5$q$, 46, 47, 233, false, true, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$),
(458, $q$ca5facab-8240-42e8-b6c7-3071befafd7d$q$, 46, 48, 239, false, true, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$),
(459, $q$f0c0b431-82d0-42f8-9245-87d326f42d41$q$, 46, 49, 241, false, true, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$),
(460, $q$aeb59513-33a4-4fb9-b490-d5621036d193$q$, 46, 50, 247, false, true, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$, $q$2026-12-08 23:34:09.457$q$),
(461, $q$7d7a8a2c-76b9-4d36-a974-0919d09f2ed4$q$, 47, 51, 253, false, true, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$),
(462, $q$ac4785e2-d8db-4a7c-9163-16a2ce78049f$q$, 47, 52, 258, false, true, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$),
(463, $q$c8cb3354-b7c6-44ce-8e8a-fcfccbb930d5$q$, 47, 53, 264, false, true, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$),
(464, $q$fb92c4ab-caeb-4040-b2b5-81f58dcd5069$q$, 47, 54, 267, false, true, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$),
(465, $q$a591f113-6ce4-4843-8f69-36d9ab7bfd2c$q$, 47, 55, 272, false, true, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$),
(466, $q$e0721e2c-ece9-49ac-a43e-558709ef3f17$q$, 47, 56, 277, false, true, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$),
(467, $q$c307ea2b-49db-43e6-baf2-bff1618a24dd$q$, 47, 57, 282, false, true, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$),
(468, $q$136704c6-f1a3-401e-b76f-f71371329db0$q$, 47, 58, 288, false, true, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$),
(469, $q$018e6f31-cd0b-402d-9771-468fb4e3df93$q$, 47, 59, 293, false, true, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$),
(470, $q$f6f3cb20-3394-47ab-83f1-048cd17fa4a7$q$, 47, 60, 298, false, true, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$, $q$2026-12-08 23:34:09.475$q$),
(471, $q$5a3cd308-70fa-4cbf-9a57-5be75c2423be$q$, 48, 51, 253, false, true, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$),
(472, $q$f9175931-5dda-4c86-bcf3-f5b8e04e5a37$q$, 48, 52, 258, false, true, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$),
(473, $q$b2c1a341-b267-499f-997a-262cc206e804$q$, 48, 53, 264, false, true, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$),
(474, $q$f4ca8cc4-3ac1-497d-895d-aa6a828c3302$q$, 48, 54, 267, false, true, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$),
(475, $q$b4f5acdf-1144-4c3b-a2c4-cd5394b738e5$q$, 48, 55, 272, false, true, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$),
(476, $q$601c493e-43af-43a6-8478-17d83706564f$q$, 48, 56, 277, false, true, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$),
(477, $q$743e2553-f441-4a86-824c-567231d9e3bc$q$, 48, 57, 282, false, true, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$),
(478, $q$1d8a857d-500d-40f7-938e-75755dc7c107$q$, 48, 58, 288, false, true, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$),
(479, $q$36bacf3a-67cb-420a-85b1-a5e886866f63$q$, 48, 59, 291, false, false, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$),
(480, $q$796178fe-c8b3-4362-9d7d-501b255ef9bd$q$, 48, 60, 298, false, true, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$, $q$2026-12-08 23:34:09.499$q$),
(481, $q$16cc22b9-6386-41e6-919e-3554ccb146c1$q$, 49, 51, 253, false, true, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$),
(482, $q$931b8d6f-9717-4ff8-9451-a9f5bbe3b3db$q$, 49, 52, 258, false, true, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$),
(483, $q$d79b9925-6a32-46c5-b548-2b5ce57f37a9$q$, 49, 53, 264, false, true, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$),
(484, $q$3b38c046-35e6-4598-9836-77fa0f0f4ad7$q$, 49, 54, 267, false, true, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$),
(485, $q$6269974b-d6ef-461a-a5c4-3eb52a4cc094$q$, 49, 55, 272, false, true, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$),
(486, $q$926d27cb-bbd1-43b6-acc7-24586e4a2bac$q$, 49, 56, 277, false, true, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$),
(487, $q$b1c53e37-8bb2-46a6-971e-cce492e27131$q$, 49, 57, 282, false, true, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$),
(488, $q$a34e2383-415e-4714-8952-c5036a1aa27c$q$, 49, 58, 286, false, false, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$),
(489, $q$b961dea0-71a3-48a8-ac93-401588596613$q$, 49, 59, 293, false, true, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$),
(490, $q$67c0d2e2-9e30-4b2b-8ff4-95fb5d6da002$q$, 49, 60, 298, false, true, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$, $q$2026-12-08 23:34:09.539$q$),
(491, $q$aa36d9b0-3625-4959-be9d-c410f7f8030d$q$, 50, 51, 253, false, true, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$),
(492, $q$dbdd8b1e-063d-47dd-9591-a3c631e8bd8b$q$, 50, 52, 258, false, true, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$),
(493, $q$4f944b6e-3a11-4d73-8b80-c8c15cbbbf25$q$, 50, 53, 264, false, true, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$),
(494, $q$ead4f5c7-fe10-49ee-9f98-b99e8a96aec3$q$, 50, 54, 267, false, true, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$),
(495, $q$43fb97b2-8f6b-45d7-954b-512abe434e19$q$, 50, 55, 272, false, true, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$),
(496, $q$302b37a6-754c-48ce-b37b-1fd78b9cddcf$q$, 50, 56, 276, false, false, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$),
(497, $q$1bf826e3-5a96-4405-bfd1-9be975ba8d7c$q$, 50, 57, 281, false, false, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$),
(498, $q$423b55e7-a8f2-49f9-88f6-2dcd92a67833$q$, 50, 58, 288, false, true, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$),
(499, $q$7a97372b-5cee-4a2a-b273-dbf4da66f940$q$, 50, 59, 293, false, true, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$),
(500, $q$d149ec8f-0b0f-4ba8-9cf6-8aeb0f6cfab8$q$, 50, 60, 298, false, true, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$, $q$2026-12-08 23:34:09.561$q$);
INSERT INTO "user_tryout_answers" ("id", "uuid", "attempt_id", "question_id", "selected_option_id", "is_doubtful", "is_correct", "answered_at", "created_at", "updated_at") VALUES
(501, $q$584a609a-ebbf-4dad-8114-1541840f3fe4$q$, 51, 51, 253, false, true, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$),
(502, $q$c8cac572-a30e-4efb-af33-1370e1f3651f$q$, 51, 52, 258, false, true, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$),
(503, $q$e986aad2-9d5c-4568-bf5f-811d0cc087ed$q$, 51, 53, 264, false, true, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$),
(504, $q$f17636ad-bd91-42fe-80a5-56a7ae4ca1ad$q$, 51, 54, 267, false, true, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$),
(505, $q$d3d58c10-261a-494a-ae39-8b2a55b4e34d$q$, 51, 55, 271, false, false, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$),
(506, $q$e568aa51-0b84-4506-9a99-eb3c18ef1cd3$q$, 51, 56, 276, false, false, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$),
(507, $q$a6ea0d6d-f36a-48c2-9b20-d80f05317f23$q$, 51, 57, 282, false, true, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$),
(508, $q$776d93d3-b672-456b-948f-dd79954a18cd$q$, 51, 58, 288, false, true, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$),
(509, $q$a56d931d-ebd2-45fd-b279-65a7f7bce443$q$, 51, 59, 293, false, true, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$),
(510, $q$100ba9ff-e207-4309-a3cf-38988ddf5ce5$q$, 51, 60, 298, false, true, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$, $q$2026-12-08 23:34:09.576$q$),
(511, $q$5a7efc60-b77b-4fc8-8786-337aa5b90804$q$, 52, 51, 253, false, true, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$),
(512, $q$0502c185-9ccc-4225-b08f-a0df2cd2b6da$q$, 52, 52, 258, false, true, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$),
(513, $q$07569701-2217-41a9-a87c-49b2b1900ace$q$, 52, 53, 261, false, false, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$),
(514, $q$bbbb5ccb-ced2-4231-bef3-3159606a2b3b$q$, 52, 54, 266, false, false, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$),
(515, $q$b5a1531c-bb89-40ba-aed0-4d8de37888e4$q$, 52, 55, 271, false, false, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$),
(516, $q$7ef41bbe-0274-4e09-9d60-cc7e1a0abc75$q$, 52, 56, 277, false, true, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$),
(517, $q$180b56e6-bf7f-4110-b688-ea52f9b52bc9$q$, 52, 57, 282, false, true, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$),
(518, $q$57ab0e5f-ebf7-4e2c-9d4e-676053d67ea4$q$, 52, 58, 288, false, true, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$),
(519, $q$1264ba80-97ff-4dd2-9752-a0b5f047857b$q$, 52, 59, 293, false, true, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$),
(520, $q$6b8dec8f-650a-479b-8948-f51a711466b7$q$, 52, 60, 298, false, true, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$, $q$2026-12-08 23:34:09.590$q$),
(521, $q$b7cce70e-ab10-4994-a86f-3b76dedd610c$q$, 53, 51, 251, false, false, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$),
(522, $q$f4e75366-92f8-4b22-965f-7f85741e6ff3$q$, 53, 52, 256, false, false, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$),
(523, $q$8d9ba1f1-288e-4d0a-9554-7de69eaea64f$q$, 53, 53, 261, false, false, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$),
(524, $q$723a4644-26dd-4cf2-b4d0-b08e36bbcf2b$q$, 53, 54, 266, false, false, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$),
(525, $q$224e99c1-1b5a-470d-b87b-7a26b69e9d29$q$, 53, 55, 272, false, true, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$),
(526, $q$4071c633-de62-4250-84c3-970671539ca5$q$, 53, 56, 277, false, true, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$),
(527, $q$3c5a99b4-1e17-4337-adc9-1c12f99abee2$q$, 53, 57, 282, false, true, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$),
(528, $q$d971c47a-4b54-493a-8f1b-091e6a4cd1f7$q$, 53, 58, 288, false, true, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$),
(529, $q$510d8dbe-c869-4662-b18f-3eb657a2135a$q$, 53, 59, 293, false, true, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$),
(530, $q$8bb31343-6a80-42e9-a2e5-38137435c7d7$q$, 53, 60, 298, false, true, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$, $q$2026-12-08 23:34:09.614$q$),
(531, $q$4939b7b6-e365-4728-a5df-47b3adf626e4$q$, 54, 51, 251, false, false, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$),
(532, $q$7adedd94-b3c0-4bef-976c-71a795322574$q$, 54, 52, 256, false, false, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$),
(533, $q$14c09fd5-8dce-444f-a270-757c704e9bb5$q$, 54, 53, 261, false, false, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$),
(534, $q$2d95320e-4258-4b9a-949f-3e2ca44f4df0$q$, 54, 54, 267, false, true, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$),
(535, $q$33b2d099-0872-44ec-877a-c78327494e99$q$, 54, 55, 272, false, true, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$),
(536, $q$229c305f-6ded-45ba-bcf8-58eadb5a59fd$q$, 54, 56, 277, false, true, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$),
(537, $q$9d6f4287-b942-4104-9fb6-d3c5cde9f1ee$q$, 54, 57, 282, false, true, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$),
(538, $q$76bf6a7e-5d97-4d09-839d-401878b7c2a2$q$, 54, 58, 288, false, true, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$),
(539, $q$50578c1f-03a5-47ef-adb8-481061410149$q$, 54, 59, 293, false, true, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$),
(540, $q$d1017ce1-8c0a-459d-bb3c-cab8c1314ea6$q$, 54, 60, 296, true, false, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$, $q$2026-12-08 23:34:09.637$q$),
(541, $q$a1256ba5-3626-45f1-baa4-325768c20ed9$q$, 55, 51, 251, false, false, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$),
(542, $q$c7467307-b666-4903-8283-5e78e1a7d50e$q$, 55, 52, 256, false, false, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$),
(543, $q$c3db4674-a490-4312-8875-918a1d68d28f$q$, 55, 53, 264, false, true, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$),
(544, $q$716e5f3c-68d9-417a-8d23-936ed3c7c1a8$q$, 55, 54, 267, false, true, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$),
(545, $q$54df4af7-8d31-4d61-a0a3-4847ce0a009a$q$, 55, 55, 272, false, true, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$),
(546, $q$3ad0af3a-0179-4159-bc2b-747fb1c65660$q$, 55, 56, 277, false, true, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$),
(547, $q$5b8ad0cd-bf73-4332-bf6d-0b9e614304be$q$, 55, 57, 282, false, true, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$),
(548, $q$8e90a8ce-aaed-4517-8e2b-b5571ed67f7d$q$, 55, 58, 288, false, true, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$),
(549, $q$90f9d296-457b-4f20-9ee6-7324d54fd8c3$q$, 55, 59, 293, false, true, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$),
(550, $q$33333a18-b02c-49e4-9d5c-799815090269$q$, 55, 60, 296, true, false, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$, $q$2026-12-08 23:34:09.650$q$);
INSERT INTO "user_tryout_answers" ("id", "uuid", "attempt_id", "question_id", "selected_option_id", "is_doubtful", "is_correct", "answered_at", "created_at", "updated_at") VALUES
(551, $q$60c201bf-0d99-4916-b6d3-eed0bef4b124$q$, 56, 51, 251, false, false, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$),
(552, $q$88ee2b3f-3376-4f89-b152-f44eaffe7105$q$, 56, 52, 258, false, true, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$),
(553, $q$2caa2b74-60ee-41ac-977c-24ee3e8f75ad$q$, 56, 53, 264, false, true, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$),
(554, $q$eccd49e5-5413-4af3-ab76-4c747e922edc$q$, 56, 54, 267, false, true, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$),
(555, $q$593df997-c83c-4b38-99f5-8dfed2f6b203$q$, 56, 55, 272, false, true, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$),
(556, $q$ea392c45-8805-4671-8d7b-ff7863267670$q$, 56, 56, 277, false, true, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$),
(557, $q$3af645fb-79c8-4efa-8cde-98910c0b3685$q$, 56, 57, 282, false, true, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$),
(558, $q$a104c2b8-6ccd-4e58-8322-90204bea46f3$q$, 56, 58, 288, false, true, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$),
(559, $q$142e118f-18dc-45a3-afb1-a7ee4f816ea2$q$, 56, 59, 293, false, true, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$),
(560, $q$b455b114-9870-41fc-86c4-5be6f37e6474$q$, 56, 60, 296, true, false, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$, $q$2026-12-08 23:34:09.663$q$);
SELECT setval(pg_get_serial_sequence('"user_tryout_answers"','id'), (SELECT MAX(id) FROM "user_tryout_answers"));

-- user_notifications (14)
INSERT INTO "user_notifications" ("id", "uuid", "recipient_id", "title", "message", "notification_type", "target_url", "is_read", "read_at", "created_at") VALUES
(1, $q$6adad62f-8c45-436b-aa7e-644c912a8383$q$, 1, $q$14 Kursus SMA/UTBK & 6 Paket Tryout Aktif$q$, $q$Seluruh katalog materi SMA, simulasi UTBK-SNBT, Ujian Mandiri PTN, OSN, dan papan peringkat telah tersinkronisasi.$q$, $q$SYSTEM$q$, $q$/admin$q$, false, NULL, $q$2026-12-08 23:34:11.743$q$),
(2, $q$82ee1070-632e-408f-aa98-ce5fc74c7081$q$, 1, $q$Top-Up Baru: Sultan Pack 1200 Koin$q$, $q$Kevin Wijaya telah menyelesaikan pembayaran Rp 249.000 melalui BCA Virtual Account.$q$, $q$TRANSACTION$q$, $q$/admin$q$, false, NULL, $q$2026-12-08 23:34:11.755$q$),
(3, $q$74206668-7a14-49a5-bb5a-30d9114c99a1$q$, 1, $q$Diskusi Bounty 40 Koin di Forum OSN$q$, $q$Kevin Wijaya membuka diskusi baru mengenai karakteristik soal Binary Search on the Answer.$q$, $q$DISCUSSION$q$, $q$/community$q$, false, NULL, $q$2026-12-08 23:34:11.777$q$),
(4, $q$8b716088-940d-4730-b8ee-0891d6a1c9bf$q$, 1, $q$Partisipasi Tryout Akbar UTBK-SNBT #1 Meningkat$q$, $q$Sebanyak 10 peserta telah menyelesaikan evaluasi pada paket Tryout Akbar UTBK-SNBT 2026 #1 minggu ini.$q$, $q$ANNOUNCEMENT$q$, $q$/learn?tab=leaderboard$q$, true, $q$2026-12-07 23:34:02.685$q$, $q$2026-12-08 23:34:11.801$q$),
(5, $q$2632becc-ca0b-4d1e-9fd0-14944d72eb81$q$, 2, $q$Balasan Baru di Diskusi Penalaran Umum$q$, $q$Siti Rahmawati membalas pertanyaanmu tentang perbedaan kontraposisi, invers, dan Hukum De Morgan.$q$, $q$DISCUSSION$q$, $q$/community$q$, false, NULL, $q$2026-12-08 23:34:11.812$q$),
(6, $q$138f62f4-7797-4c3a-9047-677bd15a72a2$q$, 2, $q$Evaluasi Tryout Akbar UTBK-SNBT #1 Tersedia$q$, $q$Skor dan pembahasan lengkap per butir soal sudah dapat ditinjau. Cek posisimu di papan peringkat nasional.$q$, $q$TRYOUT$q$, $q$/learn?tab=leaderboard$q$, false, NULL, $q$2026-12-08 23:34:11.832$q$),
(7, $q$fd80eaad-3be7-47f3-9db0-65cc8d7d5be8$q$, 2, $q$Materi Baru: Matematika Tingkat Lanjut Kalkulus$q$, $q$Pelajari limit fungsi, garis singgung turunan, optimasi nilai ekstrem, dan volume benda putar untuk Ujian Mandiri PTN.$q$, $q$COURSE$q$, $q$/courses/matematika-lanjut-kalkulus-ptn$q$, false, NULL, $q$2026-12-08 23:34:11.852$q$),
(8, $q$8e8e7125-19d4-4378-80f3-3debf2a18388$q$, 2, $q$Paket Tryout Fokus UTBK-SNBT #3 Dibuka Gratis$q$, $q$Uji kesiapan kaidah EYD V, kriptografi bahasa panda PPU, dan Penalaran Matematika kontekstual sekarang.$q$, $q$ANNOUNCEMENT$q$, $q$/learn?tab=tryouts$q$, false, NULL, $q$2026-12-08 23:34:11.869$q$),
(9, $q$99bee9a6-79c6-479b-ba4f-78776efee281$q$, 2, $q$Top-Up 500 Koin Berhasil Dikonfirmasi$q$, $q$Pembayaran Pejuang Pack 500 Koin via QRIS telah berhasil dan saldo dompetmu sudah diperbarui.$q$, $q$TRANSACTION$q$, $q$/wallet$q$, true, $q$2026-12-07 23:34:02.685$q$, $q$2026-12-08 23:34:11.884$q$),
(10, $q$c42ea97f-2632-486a-ae0b-cee7ab2824eb$q$, 3, $q$Jawabanmu Terpilih Sebagai Best Answer$q$, $q$Hana Kusuma menandai penjelasan tabel MRS Larutan Penyangga vs Hidrolisis milikmu sebagai Best Answer (+20 Koin).$q$, $q$DISCUSSION$q$, $q$/community$q$, false, NULL, $q$2026-12-08 23:34:11.897$q$),
(11, $q$8bd3298f-1cf8-4f76-8e75-ee54578fab19$q$, 3, $q$Peringkat #1 Leaderboard Tryout Akbar UTBK-SNBT #1$q$, $q$Selamat! Kamu menempati peringkat pertama pada papan peringkat Tryout Akbar UTBK-SNBT 2026 #1.$q$, $q$TRYOUT$q$, $q$/learn?tab=leaderboard$q$, false, NULL, $q$2026-12-08 23:34:11.914$q$),
(12, $q$2569ffe9-b510-4543-9a53-c23d32d4be22$q$, 3, $q$Modul Biologi Respirasi Aerob & Genetika Siap Dipelajari$q$, $q$Dilengkapi diagram alur glikolisis hingga kemiosmosis mitokondria untuk persiapan SIMAK UI dan TKA.$q$, $q$COURSE$q$, $q$/courses/biologi-sel-metabolisme-genetika-sma$q$, true, $q$2026-12-07 23:34:02.685$q$, $q$2026-12-08 23:34:11.933$q$),
(13, $q$83afd8b8-2619-498f-82e5-ddd43dd78e91$q$, 10, $q$Modul OSN Informatika: Algoritma & Struktur Data$q$, $q$Pelajari analisis kompleksitas Big-O, Binary Search on the Answer, Dijkstra, dan Dynamic Programming.$q$, $q$COURSE$q$, $q$/courses/osn-informatika-algoritma-kompetitif$q$, false, NULL, $q$2026-12-08 23:34:11.949$q$),
(14, $q$376b18fd-b639-4b12-b0ef-68d805cc9144$q$, 4, $q$Simulasi Ujian Mandiri PTN Saintek Telah Dibuka$q$, $q$Kerjakan latihan Matematika Tingkat Lanjut dan Fisika Mekanika-Listrik untuk persiapan UTUL UGM.$q$, $q$TRYOUT$q$, $q$/learn?tab=tryouts$q$, false, NULL, $q$2026-12-08 23:34:11.962$q$);
SELECT setval(pg_get_serial_sequence('"user_notifications"','id'), (SELECT MAX(id) FROM "user_notifications"));

-- coin_transactions (18)
INSERT INTO "coin_transactions" ("id", "uuid", "wallet_id", "amount", "transaction_type", "description", "created_at") VALUES
(1, $q$53b3a805-b15e-41cd-acd8-5863ca5feb3c$q$, 1, 5000, $q$TOPUP$q$, $q$Saldo operasional Tim Akademik BelajarKita$q$, $q$2026-12-08 23:34:02.689$q$),
(2, $q$acb4d6d2-f2e6-489f-8752-ae26e54ddb9e$q$, 1, 1200, $q$REWARD$q$, $q$Alokasi dana penghargaan Leaderboard Tryout Nasional SNBT$q$, $q$2026-12-08 23:34:02.708$q$),
(3, $q$0cef59ce-7be2-423b-aa2b-416d1eb605d0$q$, 1, -100, $q$PURCHASE$q$, $q$Verifikasi sistem pembukaan paket tryout berbayar$q$, $q$2026-12-08 23:34:02.726$q$),
(4, $q$38c16369-5a57-4d0d-ab01-47325940ca9d$q$, 2, 500, $q$TOPUP$q$, $q$Top-up Pejuang Pack 500 Koin via QRIS$q$, $q$2026-12-08 23:34:02.742$q$),
(5, $q$ae558382-8e9e-46d5-9fce-263222b7997e$q$, 2, -50, $q$TRYOUT_FEE$q$, $q$Pendaftaran Tryout Intensif UTBK-SNBT #2: Literasi$q$, $q$2026-12-08 23:34:02.760$q$),
(6, $q$bb223dd0-d3a5-418e-9b7c-889d28b62a71$q$, 2, -25, $q$DEDUCTION$q$, $q$Escrow bounty diskusi: Kontraposisi vs Invers di Penalaran Umum$q$, $q$2026-12-08 23:34:02.788$q$),
(7, $q$e4116356-95bb-47ce-bda5-b0f94b4c17d4$q$, 2, 50, $q$REWARD$q$, $q$Bonus menyelesaikan modul Penalaran Umum dan Kalkulus minggu ini$q$, $q$2026-12-08 23:34:02.807$q$),
(8, $q$b63e36c4-9622-4b7b-aa2c-417f252f036f$q$, 3, 500, $q$TOPUP$q$, $q$Top-up Pejuang Pack 500 Koin via GoPay$q$, $q$2026-12-08 23:34:02.820$q$),
(9, $q$b5cd9f09-01e5-4c2e-8c99-930a25503a6f$q$, 3, 130, $q$REWARD$q$, $q$Bonus konsistensi belajar 14 hari berturut-turut$q$, $q$2026-12-08 23:34:02.835$q$),
(10, $q$f787e1b3-6ec9-41f5-90d2-e1468b076459$q$, 3, 50, $q$REWARD$q$, $q$Akumulasi hadiah Best Answer di Forum Diskusi UTBK & Sains$q$, $q$2026-12-08 23:34:02.846$q$),
(11, $q$bb134b1e-a814-4e25-9f71-94c0b392aa1b$q$, 3, 100, $q$REWARD$q$, $q$Peringkat 1 Tryout Akbar UTBK-SNBT 2026 #1$q$, $q$2026-12-08 23:34:02.869$q$),
(12, $q$9b39353b-ce2d-4145-8500-f11571ed9c58$q$, 4, 150, $q$TOPUP$q$, $q$Top-up Reguler Pack 150 Koin via OVO$q$, $q$2026-12-08 23:34:02.888$q$),
(13, $q$27b9983a-09e8-4914-82e8-21b7002eea80$q$, 4, -30, $q$DEDUCTION$q$, $q$Pencairan bounty Best Answer SPLDV ke Siti Rahmawati$q$, $q$2026-12-08 23:34:02.907$q$),
(14, $q$9f0136d3-734f-44ce-b368-28adb01e2d86$q$, 4, 25, $q$REFUND$q$, $q$Pengembalian koin pendaftaran sesi simulasi terjadwal ulang$q$, $q$2026-12-08 23:34:02.923$q$),
(15, $q$dfacad4c-8e69-40e9-8bf8-dcba04ade564$q$, 10, 1200, $q$TOPUP$q$, $q$Top-up Sultan Pack 1200 Koin via BCA Virtual Account$q$, $q$2026-12-08 23:34:02.937$q$),
(16, $q$5e69a45e-a6dd-4b31-a4ca-cd33825f916e$q$, 10, -40, $q$DEDUCTION$q$, $q$Escrow bounty diskusi Binary Search on the Answer OSN Informatika$q$, $q$2026-12-08 23:34:02.953$q$),
(17, $q$fe6eb893-05c9-4488-80c6-3468875d53cf$q$, 5, 500, $q$TOPUP$q$, $q$Top-up Pejuang Pack 500 Koin via ShopeePay$q$, $q$2026-12-08 23:34:02.973$q$),
(18, $q$27511651-9a1d-4eb7-b4eb-d7ebb28b5286$q$, 5, -45, $q$TRYOUT_FEE$q$, $q$Pendaftaran Simulasi TKA SMA: Kimia, Biologi & Ekonomi Pasar$q$, $q$2026-12-08 23:34:02.989$q$);
SELECT setval(pg_get_serial_sequence('"coin_transactions"','id'), (SELECT MAX(id) FROM "coin_transactions"));

-- top_up_payments (9)
INSERT INTO "top_up_payments" ("id", "uuid", "wallet_id", "package_id", "payment_gateway_ref", "payment_method", "total_price", "payment_url", "status", "paid_at", "created_at", "updated_at") VALUES
(1, $q$135f4853-63a6-457c-86d4-3febdf357236$q$, 2, 4, $q$BK-PAY-20261118-001$q$, $q$QRIS$q$, 115000, $q$https://pay.belajarkita.id/invoice/BK-PAY-20261118-001$q$, $q$SUCCESS$q$, $q$2026-12-04 23:34:02.685$q$, $q$2026-12-08 23:34:03.007$q$, $q$2026-12-08 23:34:03.007$q$),
(2, $q$d0839c79-7962-44dc-8652-84193452e0c8$q$, 3, 4, $q$BK-PAY-20261119-002$q$, $q$GOPAY$q$, 115000, $q$https://pay.belajarkita.id/invoice/BK-PAY-20261119-002$q$, $q$SUCCESS$q$, $q$2026-12-05 23:34:02.685$q$, $q$2026-12-08 23:34:03.023$q$, $q$2026-12-08 23:34:03.023$q$),
(3, $q$4f9bb33d-8a15-446a-922a-afa5469837ce$q$, 4, 3, $q$BK-PAY-20261119-003$q$, $q$OVO$q$, 39000, $q$https://pay.belajarkita.id/invoice/BK-PAY-20261119-003$q$, $q$SUCCESS$q$, $q$2026-12-05 23:34:02.685$q$, $q$2026-12-08 23:34:03.049$q$, $q$2026-12-08 23:34:03.049$q$),
(4, $q$996c3dfe-90b3-4ab3-b4a5-e2bb57815536$q$, 10, 5, $q$BK-PAY-20261120-004$q$, $q$BCA_VA$q$, 249000, $q$https://pay.belajarkita.id/invoice/BK-PAY-20261120-004$q$, $q$SUCCESS$q$, $q$2026-12-06 23:34:02.685$q$, $q$2026-12-08 23:34:03.067$q$, $q$2026-12-08 23:34:03.067$q$),
(5, $q$61436b33-6173-4541-b62d-716d8809ddc4$q$, 5, 4, $q$BK-PAY-20261120-005$q$, $q$SHOPEEPAY$q$, 115000, $q$https://pay.belajarkita.id/invoice/BK-PAY-20261120-005$q$, $q$SUCCESS$q$, $q$2026-12-06 23:34:02.685$q$, $q$2026-12-08 23:34:03.085$q$, $q$2026-12-08 23:34:03.085$q$),
(6, $q$bc2f47df-80bf-4617-a8b2-542741403a61$q$, 6, 2, $q$BK-PAY-20261121-006$q$, $q$QRIS$q$, 15000, $q$https://pay.belajarkita.id/invoice/BK-PAY-20261121-006$q$, $q$PENDING$q$, NULL, $q$2026-12-08 23:34:03.101$q$, $q$2026-12-08 23:34:03.101$q$),
(7, $q$92dbd4c7-002b-4510-be18-be700b55ad9a$q$, 2, 2, $q$BK-PAY-20261121-007$q$, $q$DANA$q$, 15000, $q$https://pay.belajarkita.id/invoice/BK-PAY-20261121-007$q$, $q$EXPIRED$q$, NULL, $q$2026-12-08 23:34:03.125$q$, $q$2026-12-08 23:34:03.125$q$),
(8, $q$1126d6d8-d769-4172-b32e-59588a7b541c$q$, 9, 3, $q$BK-PAY-20261121-008$q$, $q$MANDIRI_VA$q$, 39000, $q$https://pay.belajarkita.id/invoice/BK-PAY-20261121-008$q$, $q$SUCCESS$q$, $q$2026-12-07 23:34:02.685$q$, $q$2026-12-08 23:34:03.143$q$, $q$2026-12-08 23:34:03.143$q$),
(9, $q$494f6442-8bd3-436c-a5d4-afda460c6256$q$, 1, 6, $q$BK-PAY-20261121-009$q$, $q$BCA_VA$q$, 479000, $q$https://pay.belajarkita.id/invoice/BK-PAY-20261121-009$q$, $q$SUCCESS$q$, $q$2026-12-07 23:34:02.685$q$, $q$2026-12-08 23:34:03.162$q$, $q$2026-12-08 23:34:03.162$q$);
SELECT setval(pg_get_serial_sequence('"top_up_payments"','id'), (SELECT MAX(id) FROM "top_up_payments"));

-- discussion_threads (12)
INSERT INTO "discussion_threads" ("id", "uuid", "author_id", "title", "content", "category", "tryout_question_id", "lesson_id", "bounty_coins", "is_resolved", "best_reply_id", "view_count", "created_at", "updated_at", "deleted_at") VALUES
(1, $q$40f5017d-a69f-4ab4-bf39-88ddbd8ae846$q$, 2, $q$Cara cepat bedakan kontraposisi dan invers saat waktu subtes PU mepet?$q$, $q$Teman-teman, aku masih suka tertukar antara kontraposisi (~Q -> ~P) dan invers (~P -> ~Q) kalau kalimat implikasinya panjang dan memuat konjungsi "dan". Ada pola hafalan atau langkah singkat supaya tidak terjebak di Penalaran Umum? Aku pasang bounty 25 koin untuk penjelasan paling rapi.$q$, $q$COURSE_LESSON$q$, NULL, 1, 25, false, NULL, 184, $q$2026-12-08 23:34:09.690$q$, $q$2026-12-08 23:34:09.690$q$, NULL),
(2, $q$f2307f40-e297-4ee1-9089-11de1555b332$q$, 5, $q$Membedakan pernyataan yang memperkuat vs sekadar relevan di Literasi Bahasa Indonesia$q$, $q$Waktu latihan evaluasi struktur argumen ilmiah, kadang ada dua opsi yang sama-sama terdengar positif terhadap simpulan peneliti. Bagaimana cara memastikan opsi mana yang benar-benar paling memperkuat argumen kausalitas penulis?$q$, $q$COURSE_LESSON$q$, NULL, 18, 0, true, 4, 162, $q$2026-12-08 23:34:09.949$q$, $q$2026-12-08 23:34:10.143$q$, NULL),
(3, $q$5e2e9273-5303-43f1-8121-2e3ed7b94ea3$q$, 4, $q$Tryout UTBK #1 PK: Strategi tercepat menghitung x^2 + y^2 dari SPLDV tanpa salah tanda$q$, $q$Pada soal 2x + 3y = 19 dan x - y = 2 di subtes Pengetahuan Kuantitatif nomor 1, aku sempat buang waktu karena mengeliminasi dua kali untuk mencari x dan y terpisah. Apakah substitusi langsung jauh lebih aman untuk tipe koefisien 1 seperti ini?$q$, $q$TRYOUT_QUESTION$q$, 6, NULL, 30, true, 6, 245, $q$2026-12-08 23:34:10.163$q$, $q$2026-12-08 23:34:10.363$q$, NULL),
(4, $q$e9d529d8-8d8e-440c-a652-036f686f7380$q$, 8, $q$Jebakan uji angka pada soal perbandingan P-Q dan Kecukupan Data di PK SNBT$q$, $q$Sering banget di soal perbandingan kuantitas P dan Q dengan syarat interval seperti -1 < a < 0, aku cuma menguji a = -1/2 lalu langsung pilih P < Q, eh ternyata kuncinya E (tidak dapat ditentukan). Angka uji apa saja yang wajib dicek supaya tidak kecolongan?$q$, $q$COURSE_LESSON$q$, NULL, 16, 20, false, NULL, 198, $q$2026-12-08 23:34:10.384$q$, $q$2026-12-08 23:34:10.384$q$, NULL),
(5, $q$1a8a3e92-0404-4630-9500-8326570f85c2$q$, 7, $q$Cara membedakan "balanced and supportive" vs "skeptical" di soal Author Attitude$q$, $q$Di Tryout Intensif UTBK #2 bagian Literasi Bahasa Inggris soal pertama tentang urban rooftop gardens, kalimat pembuka "While urban rooftop gardens cannot completely replace..." sempat bikin aku ragu memilih skeptical. Bagaimana cara cepat membaca nada penulis?$q$, $q$TRYOUT_QUESTION$q$, 16, NULL, 15, false, NULL, 154, $q$2026-12-08 23:34:10.551$q$, $q$2026-12-08 23:34:10.551$q$, NULL),
(6, $q$5d63b333-1eae-4bee-9500-30b3d8d7c99a$q$, 7, $q$Pembagian jadwal belajar 12 minggu terakhir menuju UTBK-SNBT 2026$q$, $q$Buat teman-teman kelas 12 maupun gap year yang sedang menyusun ulang ritme belajar semester ini, aku mau berbagi pola 12 minggu yang kupakai: Minggu 1 sampai 4 fokus menuntaskan konsep inti dan catatan rumus per subtes, Minggu 5 sampai 8 latihan soal berwaktu per subtes, dan Minggu 9 sampai 12 rutin simulasi tryout penuh setiap akhir pekan diikuti bedah salah konsep di hari Minggu. Kalau kalian pembagian porsinya bagaimana?$q$, $q$GENERAL$q$, NULL, NULL, 0, false, NULL, 389, $q$2026-12-08 23:34:10.649$q$, $q$2026-12-08 23:34:10.649$q$, NULL),
(7, $q$6a31b6b0-f77a-47a8-8ec5-f8c2e7af0e03$q$, 12, $q$Simulasi Mandiri Saintek: Trik selisih kosinus pada limit trigonometri tanpa LHopital berulang$q$, $q$Di paket Simulasi Ujian Mandiri PTN Saintek nomor 1 ada soal lim_{x->0} (cos(2x) - cos(6x)) / (x * sin(4x)). Kalau diturunkan pakai aturan LHopital dua kali lumayan rawan salah tanda. Bagaimana langkah mengubah cos A - cos B yang paling ringkas?$q$, $q$TRYOUT_QUESTION$q$, 31, NULL, 0, true, 13, 176, $q$2026-12-08 23:34:10.806$q$, $q$2026-12-08 23:34:10.949$q$, NULL),
(8, $q$6b93efcc-4bad-46d7-a79e-12e3dde7f6ea$q$, 11, $q$Cara pasti membedakan kapan pakai rumus Buffer vs Hidrolisis Garam saat asam-basa dicampur$q$, $q$Setiap bertemu soal pencampuran larutan asam lemah dengan basa kuat atau basa lemah dengan asam kuat, aku sering ragu apakah harus memakai rumus penyangga Ka * (mol asam / mol basa konjugasi) atau rumus hidrolisis akar((Kw / Ka) * M). Bagaimana langkah pengecekan paling aman?$q$, $q$COURSE_LESSON$q$, NULL, 43, 20, true, 15, 215, $q$2026-12-08 23:34:10.965$q$, $q$2026-12-08 23:34:11.074$q$, NULL),
(9, $q$e1d03436-b0e7-4df9-98f8-95e9b5c22101$q$, 12, $q$Mengapa gaya normal pada bidang miring tidak sama dengan m * g saat menguraikan gaya gesek?$q$, $q$Sewaktu mengulang materi dinamika Hukum Newton pada sistem dua balok di bidang miring dan katrol, beberapa temanku masih sering menulis f_gesek = mu * m * g. Bagaimana cara menjelaskan proyeksi sudut teta pada diagram benda bebas supaya tidak terbalik antara sin teta dan cos teta?$q$, $q$COURSE_LESSON$q$, NULL, 37, 0, true, 17, 149, $q$2026-12-08 23:34:11.088$q$, $q$2026-12-08 23:34:11.185$q$, NULL),
(10, $q$ea72b818-0bcf-4234-9f04-7aae6a44b0f1$q$, 11, $q$Rincian konversi NADH dan FADH2 pada perhitungan 30-32 ATP bersih di respirasi aerob$q$, $q$Di buku lama sering tertulis 1 glukosa menghasilkan 36 atau 38 ATP, sedangkan di modul Biologi BelajarKita dan soal TKA terbaru menggunakan standar biokimia modern 2,5 ATP per NADH dan 1,5 ATP per FADH2. Boleh bantu rincikan asal angka 32 ATP untuk sel jantung/hati?$q$, $q$COURSE_LESSON$q$, NULL, 46, 0, true, 18, 183, $q$2026-12-08 23:34:11.197$q$, $q$2026-12-08 23:34:11.273$q$, NULL),
(11, $q$4859a36c-2927-4721-903c-90407b32bb38$q$, 9, $q$Membedakan pergeseran kurva permintaan vs pergerakan di sepanjang kurva saat harga barang substitusi naik$q$, $q$Dalam soal Ekonomi mikro sering ditanyakan: apabila harga biji kopi naik tajam sehingga konsumen beralih membeli daun teh, apa yang terjadi pada kurva pasar kopi dan kurva pasar teh secara terpisah?$q$, $q$COURSE_LESSON$q$, NULL, 49, 0, true, 19, 141, $q$2026-12-08 23:34:11.289$q$, $q$2026-12-08 23:34:11.383$q$, NULL),
(12, $q$982a0e6e-dff3-4387-a8be-1b9f13940fe4$q$, 10, $q$Ciri-ciri soal OSN Informatika yang bisa diselesaikan dengan Binary Search on the Answer$q$, $q$Pada Tryout Seleksi OSN-K Informatika nomor 1 kita menghitung batas maksimum 20 perbandingan untuk Binary Search pada 1 juta data terurut. Aku ingin berdiskusi lebih lanjut: pola kalimat soal optimasi seperti apa di OSN yang menandakan kita harus melakukan Binary Search pada ruang nilai jawabannya? Ada bounty 40 koin untuk penjelasan beserta contoh predikat monotoniknya.$q$, $q$TRYOUT_QUESTION$q$, 51, NULL, 40, false, NULL, 207, $q$2026-12-08 23:34:11.397$q$, $q$2026-12-08 23:34:11.397$q$, NULL);
SELECT setval(pg_get_serial_sequence('"discussion_threads"','id'), (SELECT MAX(id) FROM "discussion_threads"));

-- discussion_replies (21)
INSERT INTO "discussion_replies" ("id", "uuid", "thread_id", "author_id", "parent_reply_id", "content", "is_best_answer", "upvote_count", "created_at", "updated_at", "deleted_at") VALUES
(1, $q$4dba85b7-a2ec-454a-9b5f-62619072a805$q$, 1, 3, NULL, $q$Paling aman ingat huruf K pada Kontraposisi: posisi dibalik SEKALIGUS dinegasikan (~Q -> ~P). Kalau Invers hanya dinegasikan tanpa dibalik, sehingga nilainya tidak setara dengan kalimat awal. Jangan lupa kalau antesedennya berbentuk (A ^ B) -> C, saat dikontraposisikan pakai Hukum De Morgan menjadi ~C -> (~A v ~B), kata "dan" wajib berubah jadi "atau".$q$, false, 5, $q$2026-12-08 23:34:09.707$q$, $q$2026-12-08 23:34:09.707$q$, NULL),
(2, $q$876151d5-93d7-4762-a1cc-5da6db75ae2b$q$, 1, 2, 1, $q$Bagian perubahan "dan" menjadi "atau" lewat De Morgan itu yang paling sering bikin aku salah pilih opsi. Terima kasih banyak Siti!$q$, false, 2, $q$2026-12-08 23:34:09.822$q$, $q$2026-12-08 23:34:09.822$q$, NULL),
(3, $q$2110b03d-4d0a-47af-90da-02b887ffee7d$q$, 1, 6, NULL, $q$Tambahan satu lagi: kalau di pilihan ganda tidak ada kalimat yang memakai kata "Jika...", segera ubah P -> Q ke bentuk disjungsi setara ~P v Q ("Tidak P atau Q"). Itu sering sekali keluar di paket SNBT.$q$, false, 3, $q$2026-12-08 23:34:09.872$q$, $q$2026-12-08 23:34:09.872$q$, NULL),
(4, $q$b437a169-0515-44fd-8cd7-07c68bb4af68$q$, 2, 7, NULL, $q$Kuncinya cek hubungan sebab-akibat di kalimat simpulan peneliti. Opsi yang paling memperkuat selalu melakukan salah satu dari dua hal ini: membuktikan mekanisme sebabnya benar-benar bekerja melalui data terukur, atau menutup kemungkinan variabel pengganggu (menunjukkan kelompok kontrol dan eksperimen diuji pada kondisi lingkungan yang identik).$q$, true, 4, $q$2026-12-08 23:34:09.978$q$, $q$2026-12-08 23:34:09.978$q$, NULL),
(5, $q$cc9ef5ef-9c4f-43ea-b0d1-f47168c15f63$q$, 2, 5, 4, $q$Jelas sekali bedanya sekarang! Berarti kalau opsinya cuma membahas harga alat atau sejarah metode, itu hanya informasi sampingan yang tidak menguji kausalitasnya.$q$, false, 1, $q$2026-12-08 23:34:10.089$q$, $q$2026-12-08 23:34:10.089$q$, NULL),
(6, $q$5a215194-443e-433e-a286-4bd514874beb$q$, 3, 3, NULL, $q$Betul Dimas, begitu melihat salah satu variabel berkoefisien 1 atau -1 seperti x - y = 2, langsung pindah ruas jadi x = y + 2 agar semua tanda positif! Substitusi ke persamaan pertama: 2(y + 2) + 3y = 19 menghasilkan 5y + 4 = 19, maka y = 3 dan x = 5. Tinggal kuadratkan: 25 + 9 = 34 dalam waktu kurang dari 20 detik.$q$, true, 5, $q$2026-12-08 23:34:10.184$q$, $q$2026-12-08 23:34:10.184$q$, NULL),
(7, $q$776256a8-f899-40af-ac52-4fcbce54cf51$q$, 3, 4, 6, $q$Mengubah bentuknya supaya positif semua (`x = y + 2`) memang bikin bebas salah tanda minus. Aku tandai Best Answer ya!$q$, false, 1, $q$2026-12-08 23:34:10.325$q$, $q$2026-12-08 23:34:10.325$q$, NULL),
(8, $q$ad5977be-dc7a-461b-9219-2bd715ed862d$q$, 4, 2, NULL, $q$Untuk interval pecahan seperti (-1, 0) atau (0, 1), jangan pernah menguji titik tengahnya saja! Uji minimal dua titik ekstrem di dekat batas kiri dan batas kanan, misalnya a = -0,1 (dekat 0) dan a = -0,9 (dekat -1). Kalau tanda lebih besar/lebih kecilnya berubah di antara dua titik itu, langsung yakin jawab E.$q$, false, 3, $q$2026-12-08 23:34:10.404$q$, $q$2026-12-08 23:34:10.404$q$, NULL),
(9, $q$83557621-3214-44ab-a95f-598697423abb$q$, 4, 1, NULL, $q$Tips tambahan untuk tipe Kecukupan Data (1) dan (2): jangan gabungkan kedua pernyataan sejak awal! Tutup pernyataan (2) dulu saat menguji (1), lalu tutup pernyataan (1) saat menguji (2). Ingat bahwa pertanyaan "Apakah x > 0?" sudah dianggap CUKUP apabila pernyataan menghasilkan jawaban pasti "Tidak, x selalu negatif".$q$, false, 4, $q$2026-12-08 23:34:10.470$q$, $q$2026-12-08 23:34:10.470$q$, NULL),
(10, $q$8be287f3-5efb-4097-a915-3f3d0c5a18a3$q$, 5, 3, NULL, $q$Perhatikan posisi klausa utama setelah tanda koma! Kalimat yang diawali "While...", "Although...", atau "Despite..." menempatkan pengakuan keterbatasan di anak kalimat (concession clause), sedangkan sikap asli penulis selalu ditekankan di induk kalimatnya: "empirical monitoring indicates that vegetated roofs measurably mitigate...". Kata kerja positif dan berbasis bukti itu menandakan sikap objektif sekaligus mendukung (balanced and supportive).$q$, false, 4, $q$2026-12-08 23:34:10.567$q$, $q$2026-12-08 23:34:10.567$q$, NULL),
(11, $q$b45d91fc-271d-452c-a8dc-4039506ab241$q$, 6, 1, NULL, $q$Pola bertahap yang sangat terukur Aulia. Pastikan setiap selesai mengerjakan paket tryout, catat tiga topik dengan rasio salah tertinggi di buku evaluasi khusus, lalu baca kembali modul materinya sebelum lanjut ke paket tryout berikutnya.$q$, false, 5, $q$2026-12-08 23:34:10.661$q$, $q$2026-12-08 23:34:10.661$q$, NULL),
(12, $q$37c68fb3-4e92-4752-9776-983555aa984e$q$, 6, 4, NULL, $q$Setuju banget bagian bedah salah konsep di hari Minggu! Sebagai pejuang gap year, tahun lalu kesalahanku terlalu banyak ikut tryout tanpa meluangkan waktu mengulas ulang soal-soal yang salah.$q$, false, 3, $q$2026-12-08 23:34:10.741$q$, $q$2026-12-08 23:34:10.741$q$, NULL),
(13, $q$6b21f49a-5b03-46a0-b508-8bb2e1048965$q$, 7, 6, NULL, $q$Pakai identitas cos A - cos B = -2 * sin((A + B)/2) * sin((A - B)/2) jauh lebih cepat Rafi! Untuk cos(2x) - cos(6x), diperoleh -2 * sin(4x) * sin(-2x) = 2 * sin(4x) * sin(2x). Begitu dibagi penyebut x * sin(4x), faktor sin(4x) langsung habis dicoret, tersisa lim_{x->0} (2 * sin(2x)) / x = 2 * 2 = 4. Cuma dua baris selesai!$q$, true, 4, $q$2026-12-08 23:34:10.821$q$, $q$2026-12-08 23:34:10.821$q$, NULL),
(14, $q$7a22e556-9738-40ec-8569-15f026654e57$q$, 7, 12, 13, $q$Wah faktor sin(4x)-nya langsung saling meniadakan! Jauh lebih bersih daripada menurunkan hasil kali di penyebut. Terima kasih Fajar!$q$, false, 1, $q$2026-12-08 23:34:10.903$q$, $q$2026-12-08 23:34:10.903$q$, NULL),
(15, $q$a6d06390-9020-4bc9-a2ea-46a1fe614af9$q$, 8, 3, NULL, $q$Wajib tulis tabel MRS (Mula-mula, Reaksi, Sisa) dalam satuan milimol dulu Hana, lalu lihat baris Sisa:
1. Jika spesi LEMAH masih bersisa bersama garam/konjugasinya (dan spesi kuat habis), itu pasti LARUTAN PENYANGGA (Buffer).
2. Jika asam maupun basa HABIS bereaksi tepat di titik ekuivalen sehingga hanya tersisa garamnya saja, barulah pakai rumus HIDROLISIS GARAM (jangan lupa bagi mol garam dengan volume total campuran!).
3. Jika spesi KUAT yang bersisa, pH langsung ditentukan oleh konsentrasi sisa asam/basa kuat tersebut.$q$, true, 4, $q$2026-12-08 23:34:10.976$q$, $q$2026-12-08 23:34:10.976$q$, NULL),
(16, $q$36700af7-06d6-4ae4-b5da-862832795741$q$, 8, 11, 15, $q$Catatan untuk membagi mol garam dengan volume total campuran saat hidrolisis itu penyelamat banget! Langsung kutandai Best Answer ya kak Siti.$q$, false, 1, $q$2026-12-08 23:34:11.040$q$, $q$2026-12-08 23:34:11.040$q$, NULL),
(17, $q$51882473-ea66-4e81-8cf0-4e4b32082e63$q$, 9, 6, NULL, $q$Uji batas ekstrem sudutnya saja! Bayangkan ketika sudut kemiringan bidang teta = 0 derajat (bidang mendatar): balok tidak meluncur sendiri (komponen sejajar bidang harus 0, padahal sin 0 = 0, maka komponen sejajar pasti m * g * sin teta) dan gaya tekan ke lantai penuh sebesar m * g (cos 0 = 1, maka gaya normal tegak lurus bidang pasti N = m * g * cos teta). Uji sudut 0 derajat ini anti lupa saat ujian!$q$, true, 4, $q$2026-12-08 23:34:11.106$q$, $q$2026-12-08 23:34:11.106$q$, NULL),
(18, $q$22d163a5-5dcb-4361-8b0d-8f74e0067283$q$, 10, 3, NULL, $q$Mari kita hitung per tahapan untuk 1 molekul glukosa:
- Glikolisis (sitosol): 2 ATP langsung + 2 NADH
- Dekarboksilasi oksidatif: 2 NADH
- Siklus Krebs (2 putaran): 2 ATP (setara GTP) + 6 NADH + 2 FADH2
Total koenzim tereduksi = 10 NADH dan 2 FADH2, ditambah 4 ATP tingkat substrat. Dengan rasio kemiosmosis modern, 10 * 2,5 = 25 ATP dan 2 * 1,5 = 3 ATP, sehingga total maksimumnya 4 + 25 + 3 = 32 ATP (pada sel dengan ulang-alik malat-aspartat) atau 30 ATP (jika 2 NADH glikolisis lewat ulang-alik gliserol-fosfat).$q$, true, 3, $q$2026-12-08 23:34:11.218$q$, $q$2026-12-08 23:34:11.218$q$, NULL),
(19, $q$d74cba22-0434-42c1-9b43-9b8a5817dc95$q$, 11, 1, NULL, $q$Pisahkan analisisnya berdasarkan komoditas pada sumbu grafik:
1. Pada grafik pasar KOPI, faktor yang berubah adalah harga barang itu sendiri (P kopi naik), sehingga terjadi PERGERAKAN DI SEPANJANG kurva permintaan kopi ke kiri atas (jumlah kopi yang diminta turun).
2. Pada grafik pasar TEH, harga teh mula-mula belum berubah tetapi minat beli meningkat akibat faktor non-harga (kenaikan harga barang substitusi), sehingga seluruh kurva permintaan teh BERGESER KE KANAN yang mendorong harga dan kuantitas keseimbangan teh naik.$q$, true, 4, $q$2026-12-08 23:34:11.307$q$, $q$2026-12-08 23:34:11.307$q$, NULL),
(20, $q$7c5ed99a-e613-460f-abba-23e3be942b7c$q$, 12, 6, NULL, $q$Sinyal paling khas adalah frasa minimax: "Carilah nilai MINIMUM dari beban maksimum..." atau "Carilah jarak terdekat yang SEBESAR-BESARNYA...". Syarat wajibnya adalah fungsi keputusan `cek(X)` bersifat monotonik: misalnya kita menguji apakah N buku bisa dibagi ke K siswa dengan batas halaman maksimum X. Jika batas X saja BISA, maka untuk semua batas X + 1, X + 2 pasti juga BISA (berpola False, False, ..., True, True). Kita tinggal Binary Search titik True paling kiri dalam kompleksitas O(N log(TotalHalaman)).$q$, false, 4, $q$2026-12-08 23:34:11.413$q$, $q$2026-12-08 23:34:11.413$q$, NULL),
(21, $q$885749ca-a16e-4a2a-9670-844ce8102baa$q$, 12, 10, 20, $q$Visualisasi transisi False...False ke True...True itu bikin penulisan batas `lo` dan `hi` jadi jauh lebih bebas bug off-by-one!$q$, false, 1, $q$2026-12-08 23:34:11.495$q$, $q$2026-12-08 23:34:11.495$q$, NULL);
SELECT setval(pg_get_serial_sequence('"discussion_replies"','id'), (SELECT MAX(id) FROM "discussion_replies"));

-- discussion_votes (66)
INSERT INTO "discussion_votes" ("id", "uuid", "reply_id", "user_id", "created_at") VALUES
(1, $q$03c7fab5-5568-44cf-b640-711c7dc60270$q$, 1, 2, $q$2026-12-08 23:34:09.722$q$),
(2, $q$2370bd1e-ecd8-4696-b5cf-175d41d3187b$q$, 1, 4, $q$2026-12-08 23:34:09.736$q$),
(3, $q$606407f2-288a-40fc-88f6-b2d2412f7395$q$, 1, 7, $q$2026-12-08 23:34:09.770$q$),
(4, $q$d8b4c491-4f01-42e6-a514-d219df77453d$q$, 1, 6, $q$2026-12-08 23:34:09.791$q$),
(5, $q$c5cdc214-4cb7-4c41-845a-be32481f6d6c$q$, 1, 10, $q$2026-12-08 23:34:09.805$q$),
(6, $q$f150994b-fbca-43d9-9958-0cd72c377947$q$, 2, 3, $q$2026-12-08 23:34:09.833$q$),
(7, $q$9d26f9a5-7978-4b04-b5db-0837e4f49924$q$, 2, 7, $q$2026-12-08 23:34:09.852$q$),
(8, $q$c2d919d6-2590-42da-b8d6-f082a0903ba6$q$, 3, 2, $q$2026-12-08 23:34:09.888$q$),
(9, $q$7be90cc4-bc7f-4d75-8fbe-3123b3a10f63$q$, 3, 3, $q$2026-12-08 23:34:09.908$q$),
(10, $q$4f1cc1d5-97aa-4f98-af40-9e31bf821818$q$, 3, 8, $q$2026-12-08 23:34:09.929$q$),
(11, $q$7db54b89-4cda-4f24-9db1-1635d09b4480$q$, 4, 5, $q$2026-12-08 23:34:09.997$q$),
(12, $q$c67efa16-d3c3-4bbe-be4d-bb29c5ca36ac$q$, 4, 3, $q$2026-12-08 23:34:10.013$q$),
(13, $q$60374816-5909-476e-b2ac-7c8b77befdc9$q$, 4, 1, $q$2026-12-08 23:34:10.036$q$),
(14, $q$bf82ab61-de0f-40f5-8e02-6bc3cb417fe1$q$, 4, 9, $q$2026-12-08 23:34:10.059$q$),
(15, $q$52eb6dba-428e-46aa-8555-766f171e88e4$q$, 5, 7, $q$2026-12-08 23:34:10.108$q$),
(16, $q$6fd6145e-cfe4-4ed7-abc6-c0d9819c0e72$q$, 6, 4, $q$2026-12-08 23:34:10.201$q$),
(17, $q$829951f9-4bf1-4a9f-af39-3277922f66be$q$, 6, 2, $q$2026-12-08 23:34:10.229$q$),
(18, $q$d295f4ca-60d5-4888-b157-d7276daf4e2b$q$, 6, 5, $q$2026-12-08 23:34:10.254$q$),
(19, $q$45b3bf29-5a83-4ed5-b2db-97d00e7bb1f5$q$, 6, 6, $q$2026-12-08 23:34:10.281$q$),
(20, $q$4fa28270-459d-4d31-91cb-d9c1b82befa0$q$, 6, 8, $q$2026-12-08 23:34:10.306$q$),
(21, $q$4e760822-8ec9-4040-9c85-3b6b8993f693$q$, 7, 3, $q$2026-12-08 23:34:10.345$q$),
(22, $q$960846ce-ed33-4fe5-a65a-15c68bbcd7d8$q$, 8, 8, $q$2026-12-08 23:34:10.419$q$),
(23, $q$be124429-ea48-4d77-bb98-2224607ca942$q$, 8, 4, $q$2026-12-08 23:34:10.429$q$),
(24, $q$50f74421-ac3f-4181-aadb-f48a806ff9cc$q$, 8, 10, $q$2026-12-08 23:34:10.444$q$),
(25, $q$118c922f-6db3-457e-82a7-4b78bd214e6c$q$, 9, 8, $q$2026-12-08 23:34:10.487$q$),
(26, $q$64e2d7d1-1074-4c8e-bdf9-0e74b2a34fbc$q$, 9, 2, $q$2026-12-08 23:34:10.504$q$),
(27, $q$a6ed045e-a984-4823-80ac-ae252afe1a06$q$, 9, 3, $q$2026-12-08 23:34:10.519$q$),
(28, $q$023ca702-6c08-4d78-a626-dcbcb8b08779$q$, 9, 5, $q$2026-12-08 23:34:10.535$q$),
(29, $q$be372301-ac14-496b-b9a3-d7558ff42f90$q$, 10, 7, $q$2026-12-08 23:34:10.578$q$),
(30, $q$70152270-5951-4c89-883a-d1c7b78ac11f$q$, 10, 9, $q$2026-12-08 23:34:10.592$q$),
(31, $q$49d17ead-be87-47a9-aedd-43d2d75fdd2e$q$, 10, 11, $q$2026-12-08 23:34:10.609$q$),
(32, $q$da41331b-04e2-4a0b-95c2-601da89e3371$q$, 10, 5, $q$2026-12-08 23:34:10.631$q$),
(33, $q$dba654b8-9e1f-464f-865a-59a0caeb42e4$q$, 11, 7, $q$2026-12-08 23:34:10.674$q$),
(34, $q$7c64d582-0116-435f-9dbd-37cef174eadc$q$, 11, 2, $q$2026-12-08 23:34:10.690$q$),
(35, $q$3e7adb4e-fa62-4b64-9d3f-2e018728b016$q$, 11, 3, $q$2026-12-08 23:34:10.706$q$),
(36, $q$7ec22b5a-b83c-43a5-a3d4-862ab4acd9ed$q$, 11, 4, $q$2026-12-08 23:34:10.719$q$),
(37, $q$5c8fd531-c872-470f-891c-91631ccb2666$q$, 11, 11, $q$2026-12-08 23:34:10.731$q$),
(38, $q$c7a9fbef-67ed-499c-8097-0314a911069a$q$, 12, 7, $q$2026-12-08 23:34:10.762$q$),
(39, $q$f0d5cd26-4bb5-412b-83fc-fa0bcf2aa81f$q$, 12, 2, $q$2026-12-08 23:34:10.779$q$),
(40, $q$28134348-d889-4ff5-bcef-c834bf7c9d53$q$, 12, 12, $q$2026-12-08 23:34:10.795$q$),
(41, $q$b348f8b4-3142-4584-9e73-1d1af39c5b6a$q$, 13, 12, $q$2026-12-08 23:34:10.839$q$),
(42, $q$2995a567-632a-4594-85dc-1f7bf7cac7fa$q$, 13, 2, $q$2026-12-08 23:34:10.856$q$),
(43, $q$24717f9c-e2b9-4169-b564-c835e432f12a$q$, 13, 10, $q$2026-12-08 23:34:10.877$q$),
(44, $q$7b4dd0da-757d-4a36-84d2-2c80e61f3c6c$q$, 13, 1, $q$2026-12-08 23:34:10.887$q$),
(45, $q$8ace2e67-7707-4b5d-b4c1-158d32edc625$q$, 14, 6, $q$2026-12-08 23:34:10.928$q$),
(46, $q$c3bbaa0e-a3cf-4ada-99b7-59ff390ab116$q$, 15, 11, $q$2026-12-08 23:34:10.985$q$),
(47, $q$c14eb358-3e7a-4aff-8275-ecf375d952d3$q$, 15, 2, $q$2026-12-08 23:34:11.002$q$),
(48, $q$aa31c391-12a2-443d-8a3b-87c780561f37$q$, 15, 7, $q$2026-12-08 23:34:11.016$q$),
(49, $q$3da0111c-2923-4030-8d4f-dd7948af56c4$q$, 15, 9, $q$2026-12-08 23:34:11.028$q$),
(50, $q$84883ccc-6874-4f92-ab76-e13e5ed70ee0$q$, 16, 3, $q$2026-12-08 23:34:11.050$q$);
INSERT INTO "discussion_votes" ("id", "uuid", "reply_id", "user_id", "created_at") VALUES
(51, $q$a456a2bc-cd20-4015-8171-00cd807fcfda$q$, 17, 12, $q$2026-12-08 23:34:11.116$q$),
(52, $q$1acbd3d2-17a2-4f5c-9f38-8317866f1df5$q$, 17, 2, $q$2026-12-08 23:34:11.132$q$),
(53, $q$e848c68e-180b-4c95-80ac-ce71c5d41fb8$q$, 17, 4, $q$2026-12-08 23:34:11.148$q$),
(54, $q$ce80b08d-fe91-4cd7-8aaf-b53d760d1f16$q$, 17, 10, $q$2026-12-08 23:34:11.164$q$),
(55, $q$e4d47c21-f1bf-4730-a02c-daa1f24bc11e$q$, 18, 11, $q$2026-12-08 23:34:11.234$q$),
(56, $q$ad606ac4-4e86-41ce-ab0e-6f5797f53f51$q$, 18, 1, $q$2026-12-08 23:34:11.249$q$),
(57, $q$d2937b77-8c17-44a8-9808-db549e251096$q$, 18, 7, $q$2026-12-08 23:34:11.259$q$),
(58, $q$6ad98896-c07a-4730-bf8a-c3bf0c121e6c$q$, 19, 9, $q$2026-12-08 23:34:11.323$q$),
(59, $q$d59c8e72-6fec-4cb1-9eee-2492cdf79da2$q$, 19, 5, $q$2026-12-08 23:34:11.335$q$),
(60, $q$74686db4-6856-455c-9938-fc31b91505cd$q$, 19, 8, $q$2026-12-08 23:34:11.347$q$),
(61, $q$6161b9fd-c81a-448d-b90b-00cc02c59248$q$, 19, 2, $q$2026-12-08 23:34:11.363$q$),
(62, $q$df506655-f1a0-4c67-b6ff-100dea392b28$q$, 20, 10, $q$2026-12-08 23:34:11.430$q$),
(63, $q$48003872-b009-4405-98bd-a71c32c658a5$q$, 20, 4, $q$2026-12-08 23:34:11.444$q$),
(64, $q$36c93a96-5987-4652-87d8-e7878ed949f2$q$, 20, 2, $q$2026-12-08 23:34:11.461$q$),
(65, $q$8e1b9f6f-f206-4566-9ea2-2d080e4b4055$q$, 20, 1, $q$2026-12-08 23:34:11.471$q$),
(66, $q$ab826527-13a4-4282-9c5d-5dd32e495d14$q$, 21, 6, $q$2026-12-08 23:34:11.512$q$);
SELECT setval(pg_get_serial_sequence('"discussion_votes"','id'), (SELECT MAX(id) FROM "discussion_votes"));

-- global_chat_messages (18)
INSERT INTO "global_chat_messages" ("id", "uuid", "sender_id", "room", "message", "reply_to_id", "created_at", "deleted_at") VALUES
(1, $q$04bf96e4-ef5e-4d57-9cfa-ab7eafb497b1$q$, 1, $q$GLOBAL$q$, $q$Selamat datang di ruang obrolan BelajarKita! Gunakan kanal topik di sebelah atas untuk berdiskusi seputar UTBK-SNBT, Matematika & Sains SMA, atau persiapan OSN.$q$, NULL, $q$2026-12-08 21:59:02.685$q$, NULL),
(2, $q$37f2db2f-f040-4f16-8b7f-a88403c639a5$q$, 2, $q$GLOBAL$q$, $q$Malam semuanya! Baru selesai mengulas pembahasan Tryout Akbar UTBK-SNBT #1, diagram kesebangunan di subtes PK sangat membantu memperjelas rasio luas.$q$, NULL, $q$2026-12-08 22:12:02.685$q$, NULL),
(3, $q$a22c1658-6866-4371-ba00-2f66e3ce0fe6$q$, 3, $q$GLOBAL$q$, $q$Semangat Budi! Jangan lupa nanti akhir pekan kita latihan bareng paket Tryout Fokus #3 bagian PBM dan Penalaran Matematika ya.$q$, NULL, $q$2026-12-08 22:18:02.685$q$, NULL),
(4, $q$a0541fda-5dd6-4ba3-9fed-05983a729f84$q$, 9, $q$GLOBAL$q$, $q$Aku ikut gabung sesi akhir pekan juga ya! Siang tadi baru merampungkan modul keseimbangan pasar dan kebijakan moneter di kursus Ekonomi SMA.$q$, NULL, $q$2026-12-08 22:26:02.685$q$, NULL),
(5, $q$5334a15e-5641-4cf9-a927-580fc44297cc$q$, 4, $q$GLOBAL$q$, $q$Mantap teman-teman, melihat progres belajar kalian di leaderboard bikin makin termotivasi buat konsisten latihan setiap hari.$q$, NULL, $q$2026-12-08 22:40:02.685$q$, NULL),
(6, $q$6f629064-44d9-457d-a746-267099830802$q$, 5, $q$UTBK-SNBT$q$, $q$Teman-teman di ruang UTBK-SNBT, untuk soal bahasa buatan (bahasa panda) di PPU biasanya kalian alokasikan waktu maksimal berapa menit per butir?$q$, NULL, $q$2026-12-08 22:06:02.685$q$, NULL),
(7, $q$d1105d99-c2d7-4927-a695-8db7e14ceb2f$q$, 7, $q$UTBK-SNBT$q$, $q$Kalau aku patok maksimal 90 detik Nadia. Cari dulu satu kata yang berulang di dua kalimat contoh, lalu cek urutan Subjek-Objek-Predikatnya.$q$, NULL, $q$2026-12-08 22:13:02.685$q$, NULL),
(8, $q$23aa68f2-34c5-42f0-9ca1-3e3a3f1dda52$q$, 8, $q$UTBK-SNBT$q$, $q$Setuju sama Aulia. Sama halnya di Penalaran Matematika: kalau soal tarif progresif atau diagram pertumbuhan panjang, langsung baca kalimat tanya paling bawah dulu baru ambil angkanya.$q$, NULL, $q$2026-12-08 22:21:02.685$q$, NULL),
(9, $q$ea9f5e91-351c-4cc8-b8bd-7c8a53684530$q$, 2, $q$UTBK-SNBT$q$, $q$Trik baca kalimat pertanyaan terlebih dahulu itu juga efektif banget waktu menghadapi teks ganda di Literasi Bahasa Indonesia.$q$, NULL, $q$2026-12-08 22:33:02.685$q$, NULL),
(10, $q$92510aed-2d67-4623-9bc9-a4a16683cb10$q$, 1, $q$UTBK-SNBT$q$, $q$Strategi manajemen waktu yang tepat! Ingat juga bahwa di sistem penilaian SNBT tidak ada pengurangan nilai untuk jawaban salah, jadi pastikan tidak ada nomor yang dikosongkan.$q$, NULL, $q$2026-12-08 22:47:02.685$q$, NULL),
(11, $q$83ed7b9e-6f6b-4d05-9aee-c1482bdf665f$q$, 11, $q$MATEMATIKA-SAINS$q$, $q$Akhirnya selesai membaca modul Larutan Penyangga vs Hidrolisis Garam lengkap dengan diagram tabel MRS-nya. Sekarang jauh lebih paham bedanya kondisi titik setengah ekuivalen dan titik ekuivalen.$q$, NULL, $q$2026-12-08 22:04:02.685$q$, NULL),
(12, $q$52b058ec-d5ac-4a1e-8fe7-8ae9592111a5$q$, 3, $q$MATEMATIKA-SAINS$q$, $q$Senang dengarnya Hana! Habis Kimia lanjut ke modul Biologi Respirasi Aerob yuk, pertanyaan lokasi matriks mitokondria vs krista sering muncul di ujian mandiri.$q$, NULL, $q$2026-12-08 22:15:02.685$q$, NULL),
(13, $q$629055a4-ebe9-497f-afc4-cfd744406ee3$q$, 12, $q$MATEMATIKA-SAINS$q$, $q$Ada yang sedang mengerjakan Simulasi Ujian Mandiri PTN Saintek? Soal integral fungsi ganjil-genap pada batas simetris [-2, 2] tadi rapi sekali konsepnya.$q$, NULL, $q$2026-12-08 22:29:02.685$q$, NULL),
(14, $q$a6f0b7c8-f13c-446b-aa7b-47a3b84f84e3$q$, 6, $q$MATEMATIKA-SAINS$q$, $q$Iya Rafi, suku x^5 * cos(x) langsung bernilai nol karena fungsi ganjil pada interval simetris, jadi tinggal mengintegralkan polinomial genapnya saja!$q$, NULL, $q$2026-12-08 22:42:02.685$q$, NULL),
(15, $q$92b71905-2d95-45c7-b99d-5f62a09a9c46$q$, 10, $q$OSN-OLIMPIADE$q$, $q$Halo pejuang OSN! Malam ini ada yang mau latihan bareng Tryout Seleksi OSN-K Informatika & Matematika Diskrit?$q$, NULL, $q$2026-12-08 22:10:02.685$q$, NULL),
(16, $q$003736f7-452c-45c3-9816-cbbe500ac72f$q$, 6, $q$OSN-OLIMPIADE$q$, $q$Gas Kevin! Soal nomor 5 tentang penukaran koin {1, 6, 9, 12} untuk target 18 itu contoh klasik kenapa algoritma Greedy bisa kalah dari Dynamic Programming.$q$, NULL, $q$2026-12-08 22:20:02.685$q$, NULL),
(17, $q$6102f9d1-2674-431f-9ce9-3436abfcdeb8$q$, 10, $q$OSN-OLIMPIADE$q$, $q$Betul banget! Greedy mengambil 12 + 6 = 2 koin sih kebetulan optimal untuk 18, atau tunggu: untuk target 15 atau kombinasi tertentu Greedy bisa mengambil 12 + 1 + 1 + 1 (4 koin) padahal 9 + 6 cuma 2 koin!$q$, NULL, $q$2026-12-08 22:28:02.685$q$, NULL),
(18, $q$8f57045b-bfcc-49b6-b5a1-f92d977d80ff$q$, 2, $q$OSN-OLIMPIADE$q$, $q$Subtes Kombinatorika & Teori Bilangannya juga menantang, terutama soal prinsip inklusi-eksklusi dan sisa pembagian 2^100 mod 7 pakai pola siklus pangkat.$q$, NULL, $q$2026-12-08 22:45:02.685$q$, NULL);
SELECT setval(pg_get_serial_sequence('"global_chat_messages"','id'), (SELECT MAX(id) FROM "global_chat_messages"));

COMMIT;
