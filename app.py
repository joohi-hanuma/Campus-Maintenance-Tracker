
from flask import Flask
from post import post_bp
from get import get_bp
from update import update_bp

app = Flask(
    __name__,
    static_folder="Frontend",
    static_url_path=""
)

# Register existing API routes
app.register_blueprint(post_bp)
app.register_blueprint(get_bp)
app.register_blueprint(update_bp)


# Open frontend homepage
@app.route("/")
def home():
    return app.send_static_file("index.html")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
