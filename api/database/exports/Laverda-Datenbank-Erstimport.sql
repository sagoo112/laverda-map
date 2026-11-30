-- Laverda Map - Erstimport (codex/play-store-test, e39f430).
-- Ausschliesslich in die ausgewaehlte, leere Laverda-Datenbank importieren.
-- Enthaelt das aktuelle Schema, drei Migrationseintraege und 43 als public markierte Orte.


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*M!100616 SET @OLD_NOTE_VERBOSITY=@@NOTE_VERBOSITY, NOTE_VERBOSITY=0 */;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `schema_migrations` (
  `version` varchar(200) NOT NULL,
  `checksum` char(64) NOT NULL,
  `applied_at` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  PRIMARY KEY (`version`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

set autocommit=0;
INSERT INTO `schema_migrations` VALUES
('001_case_sensitive_place_ids.sql','a169d2e4dc8f516d11f3f0d4c8843ce3ebb868c4ec907d8e44c7bcdbecd4902d','2026-11-30 15:33:54.888449'),
('002_integrity_and_timestamps.sql','80aa8d3db2580534897d64571b232be00bceeceb41233c9663b56e38afd12f03','2026-11-30 15:33:55.013134'),
('003_tenant_authentication.sql','e022c198e69bde7b917c2812c885f81bf16f6a1548e206ab9219596fb42df9a0','2026-11-30 15:33:55.098922');
commit;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `tenants` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `slug` varchar(128) NOT NULL,
  `name` varchar(200) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  `updated_at` datetime(6) NOT NULL DEFAULT current_timestamp(6) ON UPDATE current_timestamp(6),
  `access_password_hash` varchar(255) DEFAULT NULL,
  `auth_version` bigint(20) unsigned NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_tenants_slug` (`slug`),
  CONSTRAINT `ck_tenants_active` CHECK (`is_active` in (0,1))
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

set autocommit=0;
INSERT INTO `tenants` VALUES
(1,'laverda','Laverda',1,'2026-11-30 15:33:55.481521','2026-11-30 15:33:55.481521',NULL,1);
commit;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `places` (
  `tenant_id` bigint(20) unsigned NOT NULL,
  `id` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  `type` varchar(50) DEFAULT NULL,
  `category` varchar(100) DEFAULT NULL,
  `name` varchar(500) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `address` text DEFAULT NULL,
  `country` varchar(10) DEFAULT NULL,
  `url` text DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `visibility` varchar(50) DEFAULT NULL,
  `verified` tinyint(1) DEFAULT NULL,
  `link_type` varchar(50) DEFAULT NULL,
  `tags_json` longtext DEFAULT NULL,
  `priority` int(11) DEFAULT NULL,
  `last_checked_at` date DEFAULT NULL,
  `latitude` double DEFAULT NULL,
  `longitude` double DEFAULT NULL,
  `location_mode` varchar(50) DEFAULT NULL,
  `location_label` text DEFAULT NULL,
  `location_source` varchar(100) DEFAULT NULL,
  `navigation_url` text DEFAULT NULL,
  `sort_order` int(10) unsigned NOT NULL DEFAULT 0,
  `created_at` datetime(6) NOT NULL DEFAULT current_timestamp(6),
  `updated_at` datetime(6) NOT NULL DEFAULT current_timestamp(6) ON UPDATE current_timestamp(6),
  PRIMARY KEY (`tenant_id`,`id`),
  KEY `ix_places_public_order` (`tenant_id`,`visibility`,`sort_order`),
  KEY `ix_places_filters` (`tenant_id`,`type`,`country`),
  CONSTRAINT `fk_places_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE,
  CONSTRAINT `ck_places_verified` CHECK (`verified` is null or `verified` in (0,1)),
  CONSTRAINT `ck_places_tags` CHECK (`tags_json` is null or json_valid(`tags_json`) and json_type(`tags_json`) = 'ARRAY'),
  CONSTRAINT `ck_places_coordinates` CHECK (`latitude` is null and `longitude` is null and `location_mode` is null or `latitude` is not null and `longitude` is not null and `location_mode` is not null and `latitude` between -90 and 90 and `longitude` between -180 and 180 and `location_mode` in ('exact','approx','country-centroid')),
  CONSTRAINT `ck_places_visibility` CHECK (`visibility` is null or `visibility` in ('public','hidden','private')),
  CONSTRAINT `ck_places_type` CHECK (`type` is null or `type` in ('club','private','museum','service','blog','forum','registry','shop','event','other'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

set autocommit=0;
INSERT INTO `places` VALUES
(1,'alcocknick-wordpress-com-723635','blog','Blog','LAVERDA-Blog von Nick Alcock (english)',NULL,'London City, UK','GB','https://alcocknick.wordpress.com/','OK','public',1,'website','[]',3,'2026-02-09',51.506141668584334,-0.07539217195553984,'approx','London City, UK','excel',NULL,34,'2026-11-30 15:33:55.488807','2026-11-30 15:33:55.488807'),
(1,'carbongastank-com-2b8d2a','shop','Shop','Carbongastank - Carbonteile für LAVERDA',NULL,NULL,'unknown','https://carbongastank.com/','OK','public',1,'website','[]',3,'2026-02-09',20,0,'country-centroid','World (fallback)','centroid','https://www.google.com/maps/dir/?api=1&destination=20.00000,0.00000',24,'2026-11-30 15:33:55.487148','2026-11-30 15:33:55.487148'),
(1,'clublaverdansw-org-au-8d00f6','club','Club','LAVERDA Club New South Wales Australia (AUS)',NULL,'Sydney, New South Wales NSW, Australia','AU','https://clublaverdansw.org.au/','OK','public',1,'website','[\"club\"]',1,'2026-02-09',-33.856913226024275,151.2035611667874,'exact','Sydney, New South Wales NSW, Australia','excel','https://www.google.com/maps/dir/?api=1&destination=-33.85691,151.20356',14,'2026-11-30 15:33:55.485719','2026-11-30 15:33:55.485719'),
(1,'francescaborghesi-wixsite-com-4a2227','club','Club','LAVERDA Club Italia (IT)',NULL,'Via G. Matteotti, 37, Verderio, 23879 Lecco Italy','IT','https://francescaborghesi.wixsite.com/laverdaclubitalia','OK','public',1,'website','[\"club\"]',1,'2026-02-09',45.6599789393057,9.435981452811557,'exact','Via G. Matteotti, 37, Verderio, 23879 Lecco Italy','excel','https://www.google.com/maps/dir/?api=1&destination=45.65998,9.43598',6,'2026-11-30 15:33:55.484529','2026-11-30 15:33:55.484529'),
(1,'iloc-co-uk-b644f1','club','Club','ILOC - International LAVERDA Owner\'s Club England (UK)',NULL,'London City, UK','GB','https://iloc.co.uk/','OK','public',1,'website','[\"club\"]',1,'2026-02-09',51.502081,-0.140075,'exact','London City, UK','excel','https://www.google.com/maps/dir/?api=1&destination=51.50208,-0.14008',13,'2026-11-30 15:33:55.485576','2026-11-30 15:33:55.485576'),
(1,'laverda-passion-blogspot-com-d81dfe','blog','Blog','LAVERDA Passion Blog (français)',NULL,'Paris, France','FR','https://laverda-passion.blogspot.com/','OK','public',1,'website','[]',3,'2026-02-09',48.86326717483405,2.347327982821125,'approx','Paris, France','excel',NULL,28,'2026-11-30 15:33:55.487874','2026-11-30 15:33:55.487874'),
(1,'laverda-se-090da8','club','Club','Circolo LAVERDA di Svezia - Sweden (SE)',NULL,'c/o Jörgen Lundin. Brytarvägen 8, 735 60 Ramnäs, Sweden','SE','https://laverda.se/','OK','public',1,'website','[\"club\"]',1,'2026-02-09',59.77027120758719,16.203445797666227,'exact','c/o Jörgen Lundin. Brytarvägen 8, 735 60 Ramnäs, Sweden','excel','https://www.google.com/maps/dir/?api=1&destination=59.77027,16.20345',11,'2026-11-30 15:33:55.485293','2026-11-30 15:33:55.485293'),
(1,'laverda-werkstatt-jean-francois-ischler-9bde8e','service','Werkstatt','LAVERDA Werkstatt Jean-François Ischler',NULL,'Les Charlettes 7, 2314 La Sagne, Schweiz','CH',NULL,NULL,'public',0,'place','[]',3,NULL,47.04182880904849,6.8043280547155955,'exact','Les Charlettes 7, 2314 La Sagne, Schweiz','excel','https://www.google.com/maps/dir/?api=1&destination=47.04183,6.80433',41,'2026-11-30 15:33:55.490237','2026-11-30 15:33:55.490237'),
(1,'laverda-werkstatt-peter-strasser-c84b94','service','Werkstatt','LAVERDA Werkstatt Peter Strasser',NULL,'Hübelgasse 9, 5445 Eggenwil, Schweiz','CH',NULL,NULL,'public',0,'place','[]',3,NULL,47.36906556482783,8.339533325895156,'exact','Hübelgasse 9, 5445 Eggenwil, Schweiz','excel','https://www.google.com/maps/dir/?api=1&destination=47.36907,8.33953',40,'2026-11-30 15:33:55.490044','2026-11-30 15:33:55.490044'),
(1,'laverda750-free-fr-8ad8b1','club','Club','Amicale LAVERDA 750 - France (FR)',NULL,'c/o Paul Marx, 36 rue Pierre Semard, 59273 Fretin, France','FR','http://laverda750.free.fr/web_lav750/index.php','OK','public',1,'website','[\"club\"]',1,'2026-02-09',50.558857684592944,3.1573492548750997,'exact','c/o Paul Marx, 36 rue Pierre Semard, 59273 Fretin, France','excel','https://www.google.com/maps/dir/?api=1&destination=50.55886,3.15735',8,'2026-11-30 15:33:55.484830','2026-11-30 15:33:55.484830'),
(1,'lco-bike-91f615','club','Club','LAVERDA Connection Oberpfalz (DE)',NULL,'Am Bahnhof 1, 92724 Trabitz, Deutschland','DE','https://lco.bike/','OK','public',1,'website','[\"club\"]',1,'2026-02-09',49.8015198171472,11.894768281830677,'exact','Am Bahnhof 1, 92724 Trabitz, Deutschland','excel','https://www.google.com/maps/dir/?api=1&destination=49.80152,11.89477',2,'2026-11-30 15:33:55.483841','2026-11-30 15:33:55.483841'),
(1,'motoclublaverdabreganze-com-d22a1e','club','Club','Motoclub LAVERDA Breganze (IT)',NULL,'Via Scifo 8, 36042 Breganze VI, Italien','IT','https://motoclublaverdabreganze.com/','OK','public',1,'website','[\"club\"]',1,'2026-02-09',45.7138723,11.5614001,'exact','Via Scifo 8, 36042 Breganze VI, Italien','excel','https://www.google.com/maps/dir/?api=1&destination=45.71387,11.56140',5,'2026-11-30 15:33:55.484371','2026-11-30 15:33:55.484371'),
(1,'museomotolaverda-com-e8bdd8','museum','Museum','Museo Moto LAVERDA Breganze (IT)',NULL,'Via Roma 82, 36042 Breganze VI, Italien','IT','https://museomotolaverda.com/','OK','public',1,'website','[\"museum\"]',3,'2026-02-09',45.70723,11.5588,'exact','Via Roma 82, 36042 Breganze VI, Italien','excel','https://www.google.com/maps/dir/?api=1&destination=45.70723,11.55880',15,'2026-11-30 15:33:55.485877','2026-11-30 15:33:55.485877'),
(1,'or600-webspace-rocks-b100d6','registry','Owners Registry','LAVERDA Atlas Owners Registry (UK)',NULL,NULL,'unknown','https://or600.webspace.rocks/','OK','public',1,'website','[\"club\"]',1,'2026-02-09',20,0,'country-centroid','World (fallback)','centroid','https://www.google.com/maps/dir/?api=1&destination=20.00000,0.00000',39,'2026-11-30 15:33:55.489838','2026-11-30 15:33:55.489838'),
(1,'projektorange-blogspot-com-d96ec7','blog','Blog','Project Orange - LAVERDA-Blog von René Lustenberger (deutsch)',NULL,'Luzern, Schweiz','CH','https://projektorange.blogspot.com','OK','public',1,'website','[]',3,'2026-06-09',47.051360409563344,8.309177921685501,'exact','Luzern, Schweiz','excel','https://www.google.com/maps/dir/?api=1&destination=47.05136,8.30918',42,'2026-11-30 15:33:55.490480','2026-11-30 15:33:55.490480'),
(1,'recreation-cadres-chez-alice-fr-c6caa3','blog','Blog','Website LAVERDA Strike 750 ccm (français / english)',NULL,'Paris, France','FR','http://recreation-cadres.chez-alice.fr/','OK','public',1,'website','[]',3,'2026-02-09',48.85657606942729,2.2984153544441073,'approx','Paris, France','excel',NULL,35,'2026-11-30 15:33:55.488957','2026-11-30 15:33:55.488957'),
(1,'scuderia-laverdafinland-org-0dc0f7','club','Club','Scuderia LAVERDA Finlandia - Finland (FI)',NULL,'Helsinki, Finland','FI','https://scuderia.laverdafinland.org/','OK','public',1,'website','[\"club\"]',1,'2026-02-09',60.17069101246824,24.941552986748462,'exact','Helsinki, Finland','excel','https://www.google.com/maps/dir/?api=1&destination=60.17069,24.94155',12,'2026-11-30 15:33:55.485438','2026-11-30 15:33:55.485438'),
(1,'shop-jlo-tech-fr-7d7f10','shop','Shop','JLO Tech, LAVERDA Online Shop, Aubagne, FR',NULL,'13400 Aubagne (Marseille), France','FR','https://shop.jlo-tech.fr/','OK','public',1,'website','[]',3,NULL,43.29613798692568,5.566477110153723,'exact','13400 Aubagne (Marseille), France','excel','https://www.google.com/maps/dir/?api=1&destination=43.29614,5.56648',27,'2026-11-30 15:33:55.487699','2026-11-30 15:33:55.487699'),
(1,'www-3cmoto-it-94b758','shop','Shop','3C Moto - LAVERDA Spare Parts',NULL,'Via Fratta, 25 - 36064 Mason Vicentino (VI)','IT','https://www.3cmoto.it','OK','public',1,'website','[]',3,NULL,45.712053903353436,11.592237167463345,'exact','Via Fratta, 25 - 36064 Mason Vicentino (VI)','excel','https://www.google.com/maps/dir/?api=1&destination=45.71205,11.59224',21,'2026-11-30 15:33:55.486744','2026-11-30 15:33:55.486744'),
(1,'www-laverda-ca-5245c9','service','Werkstatt','LAVERDA Canada by Columbia Car & Cycle',NULL,'357 Shakespeare Rd, Nakusp, BC V0G 1R1, Kanada','CA','http://www.laverda.ca/index.htm','OK','public',1,'website','[]',3,'2026-02-09',50.24642847367452,-117.79039353164417,'exact','357 Shakespeare Rd, Nakusp, BC V0G 1R1, Kanada','excel','https://www.google.com/maps/dir/?api=1&destination=50.24643,-117.79039',20,'2026-11-30 15:33:55.486603','2026-11-30 15:33:55.486603'),
(1,'www-laverda-club-berlin-de-9d099e','club','Club','LAVERDA Club Berlin (DE)',NULL,'Bismarckstraße 67, 12157 Berlin, Deutschland','DE','https://www.laverda-club-berlin.de/','OK','public',1,'website','[\"club\"]',1,'2026-02-09',52.461550801654575,13.339737265590527,'exact','Bismarckstraße 67, 12157 Berlin, Deutschland','excel','https://www.google.com/maps/dir/?api=1&destination=52.46155,13.33974',3,'2026-11-30 15:33:55.484020','2026-11-30 15:33:55.484020'),
(1,'www-laverda-dk-406a74','club','Club','Dansk LAVERDA Klub, Denmark (DK)',NULL,'c/o Steen Ludvigsen, Plutovej 16, 7100 Vejle, Dänemark','DK','https://www.laverda.dk/','OK','public',1,'website','[\"club\"]',1,'2026-02-09',55.7220834374162,9.510815282116875,'exact','c/o Steen Ludvigsen, Plutovej 16, 7100 Vejle, Dänemark','excel','https://www.google.com/maps/dir/?api=1&destination=55.72208,9.51082',10,'2026-11-30 15:33:55.485144','2026-11-30 15:33:55.485144'),
(1,'www-laverda-gemeinschaft-deutschland-de-d50561','club','Club','LAVERDA Gemeinschaft Deutschland (DE)',NULL,'Grundweg 4, 72184 Eutingen, Deutschland','DE','https://www.laverda-gemeinschaft-deutschland.de/','OK','public',1,'website','[\"club\"]',1,'2026-02-09',48.467193,8.771023,'exact','Grundweg 4, 72184 Eutingen, Deutschland','excel','https://www.google.com/maps/dir/?api=1&destination=48.46719,8.77102',1,'2026-11-30 15:33:55.483619','2026-11-30 15:33:55.483619'),
(1,'www-laverda-hrm-ch-27a215','service','Werkstatt','LAVERDA Classic by Hans Ruedi Möri',NULL,'LAVERDA Classic, Aarbergstrasse 5, 3268 Lobsigen','CH','https://www.laverda-hrm.ch','OK','public',1,'website','[]',3,'2026-02-09',47.02699773197077,7.293380512384678,'exact','LAVERDA Classic, Aarbergstrasse 5, 3268 Lobsigen','excel','https://www.google.com/maps/dir/?api=1&destination=47.02700,7.29338',16,'2026-11-30 15:33:55.486015','2026-11-30 15:33:55.486015'),
(1,'www-laverda-lcf-fr-7b3a4f','club','Club','LAVERDA Club de France (FR)',NULL,'2 Ter Rue Royale, 45000 Orléans, Frankreich','FR','https://www.laverda-lcf.fr/','OK','public',1,'website','[\"club\"]',1,'2026-02-09',47.898119,1.904253,'exact','2 Ter Rue Royale, 45000 Orléans, Frankreich','excel','https://www.google.com/maps/dir/?api=1&destination=47.89812,1.90425',7,'2026-11-30 15:33:55.484683','2026-11-30 15:33:55.484683'),
(1,'www-laverda-paradies-de-8e5d58','shop','Shop','LAVERDA Paradies Andy Wagner - LAVERDA Racing Teams',NULL,'Oberlohnstraße 3, 78467 Konstanz, Deutschland','DE','https://www.laverda-paradies.de','OK','public',1,'website','[]',3,'2026-02-09',47.67393297776931,9.158951568238919,'exact','Oberlohnstraße 3, 78467 Konstanz, Deutschland','excel','https://www.google.com/maps/dir/?api=1&destination=47.67393,9.15895',22,'2026-11-30 15:33:55.486879','2026-11-30 15:33:55.486879'),
(1,'www-laverda-register-de-fc4c20','forum','Forum - Registry','Deutsches LAVERDA-Register von Jürgen Wortmann',NULL,'40210 Düsseldorf, Deutschland','DE','https://www.laverda-register.de','OK','public',1,'website','[]',3,'2026-02-09',51.22094653418705,6.792361881244805,'approx','40210 Düsseldorf, Deutschland','excel',NULL,37,'2026-11-30 15:33:55.489357','2026-11-30 15:33:55.489357'),
(1,'www-laverda-team-werndl-de-affc02','blog','Blog','Homepage Moto LAVERDA Team Werndl (deutsch)',NULL,'Grafen-von-Berchem-Strasse 96, 84375 Kirchdorf a. Inn, Deutschland','DE','https://www.laverda-team-werndl.de','OK','public',1,'website','[]',3,'2026-02-09',48.24726678449428,12.984930183604027,'exact','Grafen-von-Berchem-Strasse 96, 84375 Kirchdorf a. Inn, Deutschland','excel',NULL,32,'2026-11-30 15:33:55.488522','2026-11-30 15:33:55.488522'),
(1,'www-laverdaclub-ch-710938','blog','Blog','Website über LAVERDA 650/668 Zané-Modelle (deutsch)',NULL,NULL,'CH','https://www.laverdaclub.ch/650/laverda/index.html','OK','public',1,'website','[]',3,'2026-02-09',46.81819,8.22751,'country-centroid','Switzerland (centroid)','centroid','https://www.google.com/maps/dir/?api=1&destination=46.81819,8.22751',29,'2026-11-30 15:33:55.488034','2026-11-30 15:33:55.488034'),
(1,'www-laverdaclub-ch-82bbf1','club','Club','LAVERDA Club Schweiz - LCS (CH)',NULL,'Grosssteinstrasse 25, 6438 Ibach, Schweiz','CH','https://www.laverdaclub.ch/','OK','public',1,'website','[\"club\"]',1,'2026-02-09',47.01365879009796,8.652366197044666,'exact','Grosssteinstrasse 25, 6438 Ibach, Schweiz','excel','https://www.google.com/maps/dir/?api=1&destination=47.01366,8.65237',0,'2026-11-30 15:33:55.483224','2026-11-30 15:33:55.483224'),
(1,'www-laverdaclub-eu-2a8a0c','club','Club','LAVERDA Club Nederland (NL)',NULL,'c/o Chris Adams, Voorschotenhof 11, 6843 KN Arnhem, Niederlande','NL','https://www.laverdaclub.eu/','OK','public',1,'website','[\"club\"]',1,'2026-02-09',51.95687623769266,5.859022578775521,'exact','c/o Chris Adams, Voorschotenhof 11, 6843 KN Arnhem, Niederlande','excel','https://www.google.com/maps/dir/?api=1&destination=51.95688,5.85902',9,'2026-11-30 15:33:55.484982','2026-11-30 15:33:55.484982'),
(1,'www-laverdacorse-it-fcee7f','blog','Blog','Homepage von Piero Laverda (italiano / english)',NULL,'Breganze, Italia','IT','https://www.laverdacorse.it','OK','public',1,'website','[]',3,'2026-02-09',45.706182475098764,11.565221237686789,'approx','Breganze, Italia','excel',NULL,30,'2026-11-30 15:33:55.488190','2026-11-30 15:33:55.488190'),
(1,'www-laverdafreunde-at-43657f','club','Club','LAVERDA-Freunde Österreich (AT)',NULL,'c/o Gert Schnögl, Nikolsdorfergasse 1/29, 1050 Wien, Österreich','AT','https://www.laverdafreunde.at/','OK','public',1,'website','[\"club\"]',1,'2026-02-09',48.18668838995261,16.363019054766443,'exact','c/o Gert Schnögl, Nikolsdorfergasse 1/29, 1050 Wien, Österreich','excel','https://www.google.com/maps/dir/?api=1&destination=48.18669,16.36302',4,'2026-11-30 15:33:55.484200','2026-11-30 15:33:55.484200'),
(1,'www-laverdamania-net-f806fe','blog','Blog','LAVERDA Homepage aus Frankreich (français)',NULL,'Paris, France','FR','https://www.laverdamania.net','OK','public',1,'website','[]',3,'2026-02-09',48.86443522912112,2.3201285251517128,'approx','Paris, France','excel',NULL,31,'2026-11-30 15:33:55.488366','2026-11-30 15:33:55.488366'),
(1,'www-laverdamania-net-f806fe-2','blog','Blog','Website von Jean Louis Olive JLO (français / english)',NULL,'13400 Aubagne, France','FR','https://www.Laverdamania.net','OK','public',1,'website','[]',3,'2026-02-09',43.29269772803157,5.567556197973187,'approx','13400 Aubagne, France','excel',NULL,36,'2026-11-30 15:33:55.489162','2026-11-30 15:33:55.489162'),
(1,'www-laverdascozia-co-uk-9e63d4','service','Werkstatt','LAVERDA Scozia; Keith Nairn, Howwood, Schottland',NULL,'Rear of Benview, Midton Road, Howwood, Johnstone PA9 1EA, Bonnie Scotland','GB','http://www.laverdascozia.co.uk/','OK','public',1,'website','[]',3,'2026-02-09',55.81023561093593,-4.556747158091289,'exact','Rear of Benview, Midton Road, Howwood, Johnstone PA9 1EA, Bonnie Scotland','excel','https://www.google.com/maps/dir/?api=1&destination=55.81024,-4.55675',18,'2026-11-30 15:33:55.486301','2026-11-30 15:33:55.486301'),
(1,'www-laverdino-de-59cb7c','blog','Blog','Homepage von Sigi Forster (deutsch / english)',NULL,'Kirchweg 3, 82383 Hohenpeißenberg, Deutschland','DE','https://www.laverdino.de','OK','public',1,'website','[]',3,'2026-02-09',47.792937542163706,11.007652254748834,'exact','Kirchweg 3, 82383 Hohenpeißenberg, Deutschland','excel',NULL,33,'2026-11-30 15:33:55.488665','2026-11-30 15:33:55.488665'),
(1,'www-motalia-co-uk-8838e2','shop','Shop','Motalia Ltd, LAVERDA-online Shop, Norwich, UK',NULL,'Long Stratton Rd, Forncett St Peter, Norwich, NR16 1HT','GB','https://www.motalia.co.uk/','OK','public',1,'website','[]',3,'2026-02-09',52.49681043494398,1.1640502819577645,'exact','Long Stratton Rd, Forncett St Peter, Norwich, NR16 1HT','excel','https://www.google.com/maps/dir/?api=1&destination=52.49681,1.16405',26,'2026-11-30 15:33:55.487491','2026-11-30 15:33:55.487491'),
(1,'www-motocorsa-es-f48362','service','Werkstatt','LAVERDA Werkstatt, Alfarràs, Spanien',NULL,'Avinguda de Lleida, 45, 25120 Alfarràs, Lleida, Spanien','ES','https://www.motocorsa.es/','OK','public',1,'website','[]',3,'2026-02-09',41.827698432011815,0.5695615968280846,'exact','Avinguda de Lleida, 45, 25120 Alfarràs, Lleida, Spanien','excel','https://www.google.com/maps/dir/?api=1&destination=41.82770,0.56956',19,'2026-11-30 15:33:55.486459','2026-11-30 15:33:55.486459'),
(1,'www-motostoricheitaliane-com-d84480','shop','Shop','Moto Storiche Italiane',NULL,'Viale Agostino Novella, 17, 42046 Reggiolo RE, Italia','IT','https://www.motostoricheitaliane.com','OK','public',1,'website','[]',3,'2026-02-09',44.91951751580671,10.823111368119573,'exact','Viale Agostino Novella, 17, 42046 Reggiolo RE, Italia','excel','https://www.google.com/maps/dir/?api=1&destination=44.91952,10.82311',23,'2026-11-30 15:33:55.487013','2026-11-30 15:33:55.487013'),
(1,'www-octeam-de-77a328','shop','Shop','Orange Cycle Team: Ersatzteile, Service, Umbauten, Tuning, exklusiv für LAVERDA',NULL,'Dom-Esch-Straße 83, 53881 Euskirchen, Deutschland','DE','https://www.octeam.de','OK','public',1,'website','[]',3,'2026-02-09',50.67876763629814,6.8622460395411915,'exact','Dom-Esch-Straße 83, 53881 Euskirchen, Deutschland','excel','https://www.google.com/maps/dir/?api=1&destination=50.67877,6.86225',25,'2026-11-30 15:33:55.487285','2026-11-30 15:33:55.487285'),
(1,'www-sport-connection-de-5914ef','service','Werkstatt','Sport Connection by Michael Stöcker, Fürth/Odenwald',NULL,'Erbacher Str. 62, 64658 Fürth, Deutschland','DE','http://www.sport-connection.de/','OK','public',1,'website','[]',3,'2026-02-09',49.65614689306858,8.78605204233024,'exact','Erbacher Str. 62, 64658 Fürth, Deutschland','excel','https://www.google.com/maps/dir/?api=1&destination=49.65615,8.78605',17,'2026-11-30 15:33:55.486156','2026-11-30 15:33:55.486156'),
(1,'www-vanderschalk-com-7a4178','forum','Forum - Registry','International LAVERDA 750 SFC Owners Registry',NULL,'Rotterdam, The Netherlands','NL','https://www.vanderschalk.com/sfc','OK','public',1,'website','[]',3,'2026-02-09',51.9245595444121,4.4699529397389295,'approx','Rotterdam, The Netherlands','excel',NULL,38,'2026-11-30 15:33:55.489617','2026-11-30 15:33:55.489617');
commit;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_sessions` (
  `token_hash` char(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `tenant_id` bigint(20) unsigned NOT NULL,
  `auth_version` bigint(20) unsigned NOT NULL,
  `expires_at` bigint(20) unsigned NOT NULL,
  PRIMARY KEY (`token_hash`),
  KEY `ix_auth_expiry` (`expires_at`),
  KEY `fk_auth_tenant` (`tenant_id`),
  CONSTRAINT `fk_auth_tenant` FOREIGN KEY (`tenant_id`) REFERENCES `tenants` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

set autocommit=0;
commit;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_login_limits` (
  `bucket_key` char(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  `window_started_at` bigint(20) unsigned NOT NULL,
  `attempts` int(10) unsigned NOT NULL,
  PRIMARY KEY (`bucket_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

set autocommit=0;
commit;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;
