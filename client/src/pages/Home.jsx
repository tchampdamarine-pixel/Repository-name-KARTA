import { Link } from "react-router-dom";
import "../styles/home.css";


function Home(){

    return (

        <div className="home">


            <section className="hero">


                <h1>
                    KARTA
                </h1>


                <h2>
                    Retrouvez vos documents officiels perdus
                </h2>


                <p>
                    KARTA est une plateforme qui permet de déclarer,
                    rechercher et récupérer des pièces d'identité
                    perdues ou retrouvées.
                </p>

<div className="home-buttons">


    <Link to="/search-document" className="btn">
        Rechercher un document
    </Link>


    <Link to="/found-document" className="btn">
        Déclarer un document trouvé
    </Link>


    <Link to="/lost-document" className="btn">
        Déclarer un document perdu
    </Link>


</div>


            </section>



            <section className="features">


                <div className="card">

                    <h3>
                        🔎 Recherche rapide
                    </h3>

                    <p>
                        Retrouvez un document grâce à son numéro.
                    </p>

                </div>



                <div className="card">

                    <h3>
                        📄 Déclaration facile
                    </h3>

                    <p>
                        Signalez un document perdu ou trouvé.
                    </p>

                </div>



                <div className="card">

                    <h3>
                        🔐 Sécurité
                    </h3>

                    <p>
                        Vos informations personnelles sont protégées.
                    </p>

                </div>


            </section>


        </div>

    );

}


export default Home;