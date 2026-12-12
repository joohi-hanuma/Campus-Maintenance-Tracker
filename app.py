from flask import Flask
from post import post_bp
from get import get_bp
from update import update_bp

app = Flask(__name__)

app.register_blueprint(post_bp)
app.register_blueprint(get_bp)
app.register_blueprint(update_bp)

if __name__ == "__main__":
    app.run(debug=True)