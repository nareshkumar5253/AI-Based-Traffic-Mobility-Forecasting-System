from dotenv import load_dotenv
import os


load_dotenv()


DATABASE_URL = os.getenv(
    "DATABASE_URL"
)


SECRET_KEY = os.getenv(
    "SECRET_KEY"
)


ALGORITHM = os.getenv(
    "ALGORITHM",
    "HS256"
)


ACCESS_TOKEN_EXPIRE_MINUTES = int(
    os.getenv(
        "ACCESS_TOKEN_EXPIRE_MINUTES",
        60
    )
)


print("==============================")
print("CONFIG LOADED")
print("SECRET KEY:", SECRET_KEY)
print("ALGORITHM:", ALGORITHM)
print("==============================")



if not SECRET_KEY:
    raise ValueError(
        "SECRET_KEY missing"
    )