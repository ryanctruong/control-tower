import config
import src.get_website_data as website_data
import src.get_gcp_data as gcp_data
import src.get_pubsub_data as ghostbuster_data

if __name__ == "__main__":
    website_data.run_queries(config.DATABASE_URL)
    ghostbuster_data.run_queries(config.DATABASE_URL)
    gcp_data.run_queries(config.GCP_PROJECT_ID, config.GCP_BILLING_TABLE)
