import pg from "pg";
import bcrypt from "bcryptjs";
const {Pool}=pg;
const {DATABASE_URL,ADMIN_EMAIL,ADMIN_PASSWORD,ADMIN_NAME}=process.env;
if(!DATABASE_URL||!ADMIN_EMAIL||!ADMIN_PASSWORD){console.error("Set DATABASE_URL, ADMIN_EMAIL and ADMIN_PASSWORD");process.exit(1);}
if(ADMIN_PASSWORD.length<12){console.error("ADMIN_PASSWORD must be at least 12 characters");process.exit(1);}
const pool=new Pool({connectionString:DATABASE_URL,ssl:{rejectUnauthorized:false}});
try{const hash=await bcrypt.hash(ADMIN_PASSWORD,12);await pool.query("INSERT INTO users(name,email,password_hash,role) VALUES($1,lower($2),$3,'admin') ON CONFLICT(email) DO UPDATE SET name=EXCLUDED.name,password_hash=EXCLUDED.password_hash,role='admin',active=true",[ADMIN_NAME||"Admin",ADMIN_EMAIL,hash]);console.log("Admin account created/updated.");}finally{await pool.end();}
