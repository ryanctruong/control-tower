import os
from pathlib import Path

from dotenv import load_dotenv
import src.get_website_data as website_data

if __name__ == "__main__":
    server_dir = Path(__file__).resolve().parent
    load_dotenv(server_dir / ".env")

    website_data.run_queries(os.environ["DATABASE_URL"])
