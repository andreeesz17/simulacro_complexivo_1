CREATE USER agencias_user WITH PASSWORD 'admin123';
CREATE DATABASE agencias_db OWNER agencias_user;

\c agencias_db

ALTER SCHEMA public OWNER TO agencias_user;
GRANT ALL ON SCHEMA public TO agencias_user;
GRANT CREATE ON SCHEMA public TO agencias_user;

ALTER DEFAULT PRIVILEGES FOR USER agencias_user IN SCHEMA public
GRANT ALL ON TABLES TO agencias_user;

ALTER DEFAULT PRIVILEGES FOR USER agencias_user IN SCHEMA public
GRANT ALL ON SEQUENCES TO agencias_user;

ALTER DEFAULT PRIVILEGES FOR USER agencias_user IN SCHEMA public
GRANT ALL ON FUNCTIONS TO agencias_user;
