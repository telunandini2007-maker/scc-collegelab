* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: Arial, sans-serif;
    background: #f5f7fa;
    color: #333;
}

header {
    background: #12355b;
    color: white;
    padding: 20px 7%;

    display: flex;
    justify-content: space-between;
    align-items: center;

    position: sticky;
    top: 0;
    z-index: 1000;
}

.logo {
    font-size: 24px;
    font-weight: bold;
}

nav a {
    color: white;
    text-decoration: none;
    margin-left: 18px;
}

nav a:hover {
    color: #ffd166;
}

.hero {
    min-height: 480px;

    display: flex;
    justify-content: center;
    align-items: center;

    text-align: center;

    color: white;

    background:
        linear-gradient(
            rgba(0, 0, 0, 0.55),
            rgba(0, 0, 0, 0.55)
        ),
        url("https://images.unsplash.com/photo-1532094349884-543bc11b234d")
        center/cover;
}

.hero h1 {
    font-size: 45px;
    margin-bottom: 20px;
}

.hero p {
    font-size: 20px;
    margin-bottom: 30px;
}

.btn,
button {
    background: #e76f51;
    color: white;

    border: none;

    padding: 12px 22px;

    border-radius: 6px;

    cursor: pointer;

    text-decoration: none;

    font-weight: bold;
}

button:hover,
.btn:hover {
    background: #c94c32;
}

section {
    padding: 70px 7%;
    text-align: center;
}

section h2 {
    color: #12355b;
    font-size: 32px;
    margin-bottom: 30px;
}

.features {
    display: flex;
    justify-content: center;
    gap: 25px;
    flex-wrap: wrap;
}

.features div {
    background: white;
    width: 220px;
    padding: 30px;

    border-radius: 10px;

    box-shadow: 0 3px 12px #ddd;
}

.features span {
    font-size: 40px;
}

.features h3 {
    margin: 15px 0;
}

.lab-container {
    display: grid;

    grid-template-columns:
        repeat(auto-fit, minmax(230px, 1fr));

    gap: 25px;
}

.lab-card {
    background: white;

    padding: 25px;

    border-radius: 10px;

    box-shadow: 0 3px 12px #ddd;

    text-align: left;
}

.lab-card h3 {
    color: #12355b;
    margin: 15px 0;
}

.lab-card p {
    margin: 10px 0;
    line-height: 1.5;
}

.icon {
    font-size: 55px;
}

table {
    width: 90%;
    margin: auto;

    border-collapse: collapse;

    background: white;
}

th,
td {
    border: 1px solid #ddd;

    padding: 14px;

    text-align: center;
}

th {
    background: #12355b;
    color: white;
}

tr:hover {
    background: #f1f5f9;
}

form {
    max-width: 500px;
    margin: auto;
}

input,
select {
    width: 100%;

    padding: 14px;

    margin: 8px 0;

    border: 1px solid #ccc;

    border-radius: 6px;

    font-size: 16px;
}

#booking {
    background: #eaf2f8;
}

#about {
    background: white;
}

#about p {
    max-width: 800px;

    margin: 15px auto;

    line-height: 1.7;
}

#contact {
    background: #eaf2f8;

    line-height: 2;
}

footer {
    background: #12355b;

    color: white;

    text-align: center;

    padding: 30px;
}

footer p {
    margin-top: 8px;
}

@media (max-width: 768px) {

    header {
        flex-direction: column;
    }

    nav {
        margin-top: 15px;
    }

    nav a {
        display: inline-block;
        margin: 5px;
    }

    .hero h1 {
        font-size: 32px;
    }

    table {
        width: 100%;
        font-size: 13px;
    }

}