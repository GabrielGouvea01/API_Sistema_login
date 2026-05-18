from flask import Flask,render_template,request
import tkinter as tk
import webbrowser


app = Flask (__name__)


def abrir_link():
    webbrowser.open("http://localhost:3000/api/dados")

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/login', methods=['POST'])
def login():
    
    user = request.form.get('user')
    password = request.form.get('password')
    
    if user == "Gabriel" and password == "1234":
        return webbrowser.open("http://localhost:3000/api/dados")
    else:
        return "Acesso negado❌"
    
if __name__ == '__main__':
    app.run("0.0.0.0", port=8000)