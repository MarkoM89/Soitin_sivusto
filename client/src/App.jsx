import { useEffect, useState } from 'react'
import './App.css'
import './osat.css'
import Soittimet from './Soittimet.jsx'
import Ylatunniste from './Ylatunniste.jsx'
import Alatunniste from "./Alatunniste.jsx"
import Haku from './Haku.jsx'
import Suodattimet from './Suodattimet.jsx'
import ValittuSoitin from './ValittuSoitin.jsx'

function App() {

  const [Data, setData] = useState();
  const [Datasyna, setDatasyna] = useState();
  const [DataValittu, setDataValittu] = useState();
  const [HakuEhdot, setHakuEhdot] = useState("")



  const valittu = (valitunSoittimenMalli) => {

      console.log('koe '+valitunSoittimenMalli)
      let valittuSyna = null
    
     Object.keys(Data).forEach(element => {

        for (let i = 0; i < Data[element].length; i++) {
          
          if (Data[element][i].malli == valitunSoittimenMalli){

              valittuSyna = Data[element][i]
              console.log(valittuSyna)
          }
        }

      });


      setDataValittu(valittuSyna)
        document.getElementById('paaOsuus').style.filter = 'blur(5px)'
  } 


  const suljettu = () => {
    setDataValittu()
    document.getElementById('paaOsuus').style.filter = 'none'
  }


  const dataHakuPaalla = () => {


    //Suodatus toiminto tähän



       /* https://www.geeksforgeeks.org/reactjs/how-to-implement-search-filter-functionality-in-reactjs/


        Tähän setDatasynan muokkaus ja alemmalle ochange osuuteen itse dataSynan.map -toiminto???

        tai

        haku-lisäpainike, joka hahmontaa map-toiminnolla ruudulle tarvittavat ja onchange vain muokkaa joko Datasynaa tai sitten kokonaan uutta muuttujaa
        */

        if (HakuEhdot === "") { 
              setDatasyna([])

            }
        else {
                  const suodatettuLuettelo = Data.filter((item) => {
                  if (item.toLowerCase()
                    .includes(HakuEhdot.toLowerCase())) { return item; }
        })

        setDatasyna(suodatettuLuettelo);
        }



        console.log(HakuEhdot)


  }

  const dataHakuPois = () => {

    

  }



  useEffect(() => {
    fetch("http://localhost:5000/syna").then(
      Response => Response.json()
    ).then(
    data => {
        setData(data)
        console.log(data)
        
      }
    )
  }, [])




  return (
    <>


<div id='uusiIkkuna'>

      {DataValittu != null ?
      <ValittuSoitin malli={DataValittu["malli"]} kuva={DataValittu["kuva"]} vaihtoehto={DataValittu["vaihtoehto"]} signaali={DataValittu["signaali"]} äänienMäärä={DataValittu["äänienMäärä"]} lahde={DataValittu["aaniLahde"]} suodatin={DataValittu["suodatin"]}
       selite={DataValittu["selitteet"]} painettuRastia={suljettu} ></ValittuSoitin>
        
      :
        <></>
      }

</div>


<div id='paaOsuus'>

  <Ylatunniste></Ylatunniste>

  <div id='hakuSuodatin'>


  {/*<Haku hakuarvo={HakuEhdot} hakuKaynnissa={dataHakuPaalla}></Haku>*/}

        <form >

            <label>Haku:
        
                <input type="text" id="hakuKentta" placeholder="Hakukenttä" value={HakuEhdot} onChange={(e) => setHakuEhdot(e.target.value)}>
                </input>

            </label>

        </form>

    <button onClick={dataHakuPaalla}>Etsi</button>

  <Suodattimet></Suodattimet>
  <button onClick={() => {document.getElementById("hakuKentta").value = ""}}>Tyhjennä</button>
  </div>


    <div className='synat'>

       {
       
       Data != null ?  


           <div>
                 {Object.keys(Data).map((valmistaja, i) => (

                        <button id={valmistaja} key={i} onClick={() => setDatasyna(Data[valmistaja].map((syna, i) => (<Soittimet key={i} kuva={syna["kuva"]} vaihtoehto={syna["vaihtoehto"]} malli={syna["malli"]} lahde={syna["aaniLahde"]} suodatin={syna["suodatin"]} 
                        selitteet={syna["selitteet"]} painettuSoitinta={valittu}></Soittimet> )))}>{valmistaja}</button>
                           ))
                           }
            </div> 


                    

        :       <p>..........</p>}


    {Datasyna}

    </div>



   <Alatunniste></Alatunniste>

</div>


    </>
  )
}

export default App
