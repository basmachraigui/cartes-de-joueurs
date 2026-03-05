import logo from './logo.svg';
import './App.css';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Playerliste from './Components/Playerliste';
let players=[
  { Name: "KYLIAN MBAPPÉ", Team: "REAL MADRID", Age: "25 ans", Nationality: "france", Img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOV-MlBlxhiovXxrnTahctr58reOHWcbllZg&s/"},
  { Name: "LAMINE YAMAL", Team: "FC Barcelone", Age: "16 ans", Nationality: "Espagne", Img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4WPjc4eVeYnQe9DoxkDVC3GFPqlPxExiwRQ&s/"},
  { Name: "VINICIUS JR.", Team: "REAL MADRID", Age: "23 ans", Nationality: "Brasil", Img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXDNA0dMpKMwENulBGsKRaopFh-Evxy1auhQ&s/"},
   { Name: "PEDRI", Team: "FC BARCELONE", Age: "21 ans", Nationality: "Espagne", Img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZJbbnx8ybgQlATGKlpYYhcQLuhVIDd9DKZA&s/"},
    { Name: "RODRI", Team: "MANCHESTER CITY", Age: "27 ans", Nationality: "Espagne", Img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoMLv5NBDswgQJ_OshcXsC89-gxxcLquHRVA&s/"},
     { Name: "Bellingham", Team: "REAL MADRID", Age: "26 ans", Nationality: "British", Img: "https://www.lequipe.fr/_medias/img-photo-jpg/le-milieu-de-terrain-du-real-madrid-jude-bellingham-lors-du-match-de-liga-contre-osasuna-le-7-octobr/1500000001851041/374:13,1668:1308-828-828-75/a0479.jpg"},
      { Name: "Cristiano ronaldo", Team: "REAL MADRID", Age: "41 ans", Nationality: "Portugal", Img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2y3_MGV61TVoZLikWhFPTT-F-CxWxHuYJzg&s"},
       { Name: "Arda güler", Team: "REAL MADRID", Age: "21 ans", Nationality: "Turque", Img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8Z9vhdynys7M5pUw2FkIQEqet4sdV5MQUjw&s/"}
]

function App() {
  return (
    <div className="App">
     <Navbar/>
    
      <Playerliste players={players}/>
    <Footer/>
   
    </div>
  );
}

export default App;
