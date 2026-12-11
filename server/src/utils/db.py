import psycopg
import config

def get_connection():
    return psycopg.connect(config.DATABASE_URL)