import logging
from datetime import datetime, timezone

from apscheduler.schedulers.blocking import BlockingScheduler

from save_air_quality import main as save_reading

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s: %(message)s",
)

logger = logging.getLogger(__name__)


def collect_data():
    logger.info("Fetching Pune air-quality data...")
    try:
        save_reading()
    except Exception:
        logger.exception("Collection failed; check the error below.")


if __name__ == "__main__":
    scheduler = BlockingScheduler(timezone="UTC")

    scheduler.add_job(
        collect_data,
        trigger="interval",
        hours=1,
        next_run_time=datetime.now(timezone.utc),
        max_instances=1,
        coalesce=True,
    )

    print("Collector started. Press Ctrl+C to stop.")

    try:
        scheduler.start()
    except (KeyboardInterrupt, SystemExit):
        print("Collector stopped.")
