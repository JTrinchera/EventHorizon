import React, { useState, useEffect } from 'react';
import { MdOpacity } from 'react-icons/md';

class Bands extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      products: [
        { id: 1, name: 'BINI', description: 'This is BINI',  info: '"BINI" is a Filipino girl group formed under the talent agency ABS-CBN Star Hunt Academy. The group consists of six members: Aiah, Colet, Maloi, Gwen, Stacey, and Mikha. They debuted in 2021 and have released several singles, gaining popularity in the Filipino music scene. They primarily focus on pop music and have gained a following for their catchy tunes and energetic performances.', cardesc: 'Featured Song:', s1: 'Pantropiko', s1Audio:'PANTROPIKO.mp3', image: 'BINI.png', gif: 'biniph.gif', spotify: '7tNO3vJC9zlHy2IJOx34ga'},
        { id: 2, name: 'CHNDTR', description: 'This is CHNDTR',  info: 'CHNDTR (pronounced as Chin Detera) is your new 3 piece punk-o-pop band from MNL PH. The band consists of guitarist and lead vocalist (Chin Detera), lead guitarist and backing vocalist (Niko Bacani) and Bassist (Sean De Leon) from "hugot" core to heart core, the goal has always been about our passion and to be an inspiration.', cardesc: 'Featured Song:', s1: 'Babalik ka pa ba?', s1Audio:'BABALIK.mp3', image: 'CHNDTR.png' , gif: 'CHN.gif', spotify:'2mDBfW8JQxZS6GYAAQRnFO'},
        { id: 3, name: 'SHIREBOUND & BUSKING', description: 'This is SHIREBOUND & BUSKING',  info: 'Shirebound & Busking is an OPM (Original Pilipino Music) duo consisting of songwriter and vocalist Sud Ballecer and instrumentalist and arranger JM Del Mundo. Their music often combines folk, indie, and alternative rock influences, featuring heartfelt lyrics and intricate musical arrangements. They gained popularity for their soulful performances and unique sound, which resonated with many Filipino music enthusiasts.', cardesc: 'Featured Song:', s1: 'Walts of Four Left Feet', s1Audio:'WALTZ.mp3', image: 'SHIRE.png', gif: 'SNB.gif',spotify:'5F6Eu8EFrLQXOqgEj5gbhJ' },
        { id: 4, name: 'SLEEP ALLEY', description: 'This is SLEEP ALLEY',  info: 'Sleep Alley is an OPM band known for their indie rock and alternative sound. The band consists of members Anjo Silvoza (vocals/guitar), Christian Jao (lead guitar), Joshua Bautista (bass), and Deejay Gobenciong (drums). They gained attention for their melodic tunes, introspective lyrics, and captivating live performances. Sleep Alley has released several singles and EPs, earning them a dedicated fanbase within the Philippine music scene.', cardesc: 'Featured Song:', s1: 'DI Naging (Tayo)', s1Audio:'NAGING.mp3', image: 'SLEEP.png', gif: 'SA.gif', spotify:'2PfMott3D1hpVkngaG4FZK' },
        { id: 5, name: 'THE VOWELS THEY ORBIT', description: 'This is THE VOWELS THEY ORBIT',  info: '"The Vowels They Orbit" is an OPM band known for their unique indie pop sound. The group consists of Nikka Melchor (vocals), Hannah Dela Cruz (vocals), Jeremy Sayas (guitar), Patch Javier (bass), and Mappy Abacan (drums). They gained popularity for their catchy melodies, poetic lyrics, and distinctive vocal harmonies. The Vowels They Orbits music often explores themes of love, relationships, and self-discovery, resonating with many listeners in the Philippine music scene.', cardesc: 'Featured Song:', s1: 'Selos', s1Audio:'SELOS.mp3', image: 'VOW.png' , gif: 'TVTO.gif', spotify:'4uBzKpWRZVpom2qXzUT3f1'},
        { id: 6, name: 'JUAN KARLOS', description: 'This is JUAN KARLOS',  info: 'Juan Karlos is an OPM artist, particularly known for his participation in the Philippine singing competition "The Voice Kids Philippines" in 2014. Juan Karlos Labajo, also known simply as JK, gained widespread recognition for his soulful voice and emotional performances during the competition. After the show, he embarked on a solo music career and released several successful singles and albums. His music spans various genres, including pop, rock, and alternative, and he has amassed a considerable fanbase in the Philippines.', cardesc: 'Featured Song:', s1: 'Shot Puno', s1Audio:'SHOT.mp3', image: 'JK.png' , gif: 'JK.gif', spotify:'0a4r2EnsevvHCukoJ1xFwJ'},
        { id: 7, name: 'MAYONNAISE', description: 'This is MAYONNAISE',  info: 'Mayonnaise is a prominent OPM (Original Pilipino Music) band known for their alternative rock sound. Formed in 2002, the band consists of Monty Macalino (vocals/guitar), Shan Regalado (drums), Carlo Servano (lead guitar), and Nikki Tirona (bass). Mayonnaise gained popularity with their catchy melodies, heartfelt lyrics, and energetic live performances. They have released several albums and singles, including hits like "Jopay," "Bakit Part 2," and "Synesthesia." Mayonnaise is celebrated for their contributions to the Philippine music scene and continues to be a favorite among Filipino rock music enthusiasts.', cardesc: 'Featured Song:', s1: 'Kapag Lasing Malambing', s1Audio:'LASING.mp3', image: 'MAYO.png' , gif: 'MYN.gif', spotify:'7lIVjtsgz0y1oRQFBAVNzq'},
        { id: 8, name: 'SYD HARTHA', description: 'This is SYD HARTHA',  info: 'Syd Hartha is an emerging OPM artist known for her poignant songwriting and soulful voice. Born Sydney Hartha Carlstedt, she gained attention for her debut single "Ayaw," which tackles themes of empowerment and self-worth. Syd Harthas music often incorporates elements of folk, indie, and alternative rock, and she has been praised for her emotive performances and thought-provoking lyrics. With her introspective songwriting and captivating vocals, Syd Hartha has quickly become a notable figure in the Philippine music scene.', cardesc: 'Featured Song:', s1: 'Tila Tala', s1Audio:'TILA.mp3', image: 'SYD.png' , gif: 'SYD.gif',spotify:'3BQ7MYNeB0wMPtHYPWvu1C'},
        { id: 9, name: 'MUNIMUNI', description: 'This is MUNIMUNI',  info: 'Munimuni is an OPM band known for their poetic songwriting and folk-pop sound. The band, whose name means "to reflect" or "to think deeply" in Filipino, consists of members Adj Jiao (vocals/guitar), TJ de Ocampo (vocals/guitar), John Owen Castro (violin), and Jolo Ferrer (drums). Munimunis music often explores themes of love, nostalgia, and introspection, drawing inspiration from Filipino culture and experiences. They have gained a dedicated following for their heartfelt performances and melodic compositions, making them one of the most respected acts in the Philippine indie music scene.', cardesc: 'Featured Song:', s1: 'Sayo', s1Audio:'SAYO.mp3', image: 'MUNIMUNI.png' , gif: 'MUN.gif',spotify:'4eKq7eArL96wSQjaaMg9Ic'},
        { id: 10, name: 'UP DHARMA DOWN', description: 'This is UP DHARMA DOWN',  info: 'Up Dharma Down (often abbreviated as UDD) is one of the most acclaimed and influential OPM bands known for their unique blend of electronic, indie, and alternative rock music. The band was formed in Manila, Philippines, in 2004 and consists of Armi Millare (vocals/keyboard), Carlos TaÃ±ada (guitar), Ean Mayor (drums), and Paul Yap (bass). Up Dharma Down gained popularity for their introspective lyrics, atmospheric soundscapes, and Armi Millares captivating vocals. They have released several critically acclaimed albums, including "Fragmented" and "Capacities," and have received numerous awards for their contributions to Philippine music. Up Dharma Downs innovative approach to music has earned them a dedicated fanbase both in the Philippines and internationally.', cardesc: 'Featured Song:', s1: 'Unti-unti', s1Audio:'UNTI.mp3', image: 'UDD.png' , gif: 'UPDD.gif', spotify:'3wbCeEPAW6po7J46netxMT'},
        { id: 11, name: 'SILENT SANCTUARY', description: 'This is SILENT SANCTUARY',  info: 'Silent Sanctuary is a well-known OPM band recognized for their unique blend of alternative rock and Filipino classical music. Formed in 2001, the band consists of members Sarkie Sarangay (vocals/guitar), Anjo Inacay (cello), Allen Calixto (drums), Jason Rondero (bass), and Kim Mirandilla (violin). Silent Sanctuary gained popularity for their heartfelt compositions, poignant lyrics, and melodic instrumentations. They have released several successful albums, including "Fuchsiang Pag-ibig" and "Langit. Luha." Silent Sanctuarys music often explores themes of love, longing, and introspection, resonating with listeners across generations in the Philippine music scene.', cardesc: 'Featured Song:', s1: 'Pasensya ka na', s1Audio:'PASENSYA.mp3', image: 'SILENT.png' , gif: 'SS.gif', spotify:'4nGp682WMiKS4X217kPw8C'},
        { id: 12, name: 'LOLA AMOUR', description: 'This is LOLA AMOUR',  info: 'Lola Amour is an OPM band known for their vibrant and catchy indie pop sound. Formed in 2016, the band consists of members Pio Dumayas (vocals/guitar), Mikha Mendoza (vocals/keyboard), Neil Tin (guitar), Bob Canamo (bass), and Allen Villar (drums). Lola Amour gained popularity for their infectious melodies, relatable lyrics, and energetic live performances. They have released several well-received singles and EPs, including "Pwede Ba," "Maybe," and "Sanity." Lola Amours music often explores themes of love, youth, and self-discovery, making them a favorite among Filipino music enthusiasts, especially in the indie music scene.', cardesc: 'Featured Song:', s1: 'Pwede ba?', s1Audio:'PWEDE.mp3', image: 'LOLA.png' , gif: 'LA.gif', spotify:'29zSTMejPhY0m7kwNQ9SPI'},
        { id: 13, name: 'SPONGE COLA', description: 'This is SPONGE COLA',  info: 'Sponge Cola is a popular OPM band known for their catchy pop-rock sound and energetic performances. Formed in 1998, the band consists of members Yael Yuzon (vocals/guitar), Gosh Dilay (bass), Armo Armovit (lead guitar), and Tmac Cruz (drums). Sponge Cola gained widespread recognition with their debut album "Palabas," which featured hit singles like "KLSP" and "Gemini." Since then, they have released several successful albums and singles, including "Tambay," "Bitiw," and "Jeepney." Sponge Colas music often explores themes of love, friendship, and everyday life, resonating with listeners across generations in the Philippine music scene.', cardesc: 'Featured Song:', s1: 'Siguro nga', s1Audio:'SIGURO.mp3', image: 'SPONGE.png' , gif: 'SC.gif',spotify:'1tXFYQZSAswt4JLB42lpye'},
        { id: 14, name: 'EARL GENERAO', description: 'This is EARL GENERAO',  info: 'Earl Generao is a Filipino singer-songwriter known for his soulful voice and heartfelt compositions. He gained recognition with his debut single "Sino," which garnered attention for its emotional lyrics and smooth R&B sound. Earl Generaos music often combines elements of R&B, soul, and pop, showcasing his versatility as an artist. He has released several successful singles and has collaborated with other artists in the Philippine music scene. Earl Generao continues to captivate audiences with his soulful performances and meaningful lyrics, establishing himself as a rising star in OPM.', cardesc: 'Featured Song:', s1: 'Lunas', s1Audio:'LUNAS.mp3', image: 'EARL.png' , gif: 'EG.gif' , spotify:'37gpPWUw01BXkRl4zg8hkk'},
        { id: 15, name: 'BITA & THE BOTFLIES', description: 'This is BITA & THE BOTFLIES',  info: 'Bita and the Botflies is a Filipino band known for their eclectic and experimental sound. The group was formed in 2018 and consists of Bita PejiÄ‡ (vocals), James Bita (bass), Bvnk (guitar), Jake Masanque (drums), and Kapitan Kulam (synthesizers). Bita and the Botflies gained attention for their unique blend of genres, incorporating elements of punk, jazz, blues, and spoken word poetry into their music. Their lyrics often tackle social issues and personal experiences, delivered with raw emotion and intensity. The bands unconventional approach to music has earned them a dedicated following in the Philippine indie music scene.', cardesc: 'Featured Song:', s1: 'Sisikat ka, Iha', s1Audio:'SISIKAT.mp3', image: 'BITA.png' , gif: 'BATFB.gif', spotify:'6wQbHETCxSB5DY6ujtAeZ3'},


      ],

      flippedCards: [],
      showPopup: false,
      selectedProduct: null,
      popupDescription: '',
      audioPlaying: null, // Track which audio is currently playing
    };
    this.audioRefs = {}; // Object to hold audio element references
    this.popupRef = React.createRef(); // Create a ref for the popup
  }

  componentDidUpdate(prevProps, prevState) {
    if (this.state.showPopup && !prevState.showPopup) {
      document.addEventListener('mousedown', this.handleClickOutside);
    } else if (!this.state.showPopup && prevState.showPopup) {
      document.removeEventListener('mousedown', this.handleClickOutside);
    }
  }

  handleClickOutside = (event) => {
    if (this.popupRef.current && !this.popupRef.current.contains(event.target)) {
      this.handlePopupClose();
    }
  }

  flipCard = (productId) => {
    this.setState(prevState => ({
      flippedCards: prevState.flippedCards.includes(productId)
        ? prevState.flippedCards.filter(id => id !== productId)
        : [...prevState.flippedCards, productId]
    }));
  }

  togglePopup = (product) => {
    const { showPopup, selectedProduct } = this.state;
    if (!showPopup || (showPopup && selectedProduct.id !== product.id)) {
      this.setState({
        showPopup: true,
        selectedProduct: product,
        popupDescription: `
          <h2>${product.description}</h2>
          <p>${product.info}</p>
        `
      }, () => {
        // Pause any currently playing audio
        if (this.state.audioPlaying !== null) {
          this.handleAudioPlayback(this.state.audioPlaying, false);
        }
        // Play the selected product's audio
        this.handleAudioPlayback(product.id, false);
        this.setState({ audioPlaying: product.id });
      });
    } else {
      this.setState({
        showPopup: false,
        selectedProduct: null,
        popupDescription: ''
      }, () => {
        // Pause the audio when closing the popup
        this.handleAudioPlayback(product.id, false);
        this.setState({ audioPlaying: null });
      });
    }
  }

  handleMouseEnter = (productId) => {
    if (!this.state.showPopup) {
      const audio = this.audioRefs[productId];
      if (audio && audio.paused) {
        this.handleAudioPlayback(productId, true);
        this.setState({ audioPlaying: productId });
      }
    }
  }

  handleMouseLeave = (productId) => {
    if (!this.state.showPopup) {
      // Pause the audio when mouse leaves
      this.handleAudioPlayback(productId, false);
      this.setState({ audioPlaying: null });
    }
  }

  handleAudioPlayback = (productId, play) => {
    if (this.audioRefs[productId]) {
      if (play) {
        this.audioRefs[productId].play();
      } else {
        this.audioRefs[productId].pause();
      }
    }
  }

  handlePopupClose = () => {
    const { selectedProduct } = this.state;
    this.setState({
      showPopup: false,
      selectedProduct: null,
      popupDescription: ''
    }, () => {
      // Pause the audio when closing the popup
      if (selectedProduct) {
        this.handleAudioPlayback(selectedProduct.id, false);
      }
      this.setState({ audioPlaying: null });
    });
  }

  handleIframeClick = () => {
    // Music should stop when the iframe is clicked
    const { selectedProduct } = this.state;
    if (selectedProduct) {
      this.handleAudioPlayback(selectedProduct.id, false);
      this.setState({ audioPlaying: null });
    }
  }
  
  render() {
    return (
      <div>
        <h1>Bands</h1>
        <div className="product-list">
          {this.state.products.map(product => (
            <div 
              key={product.id} 
              className={`product ${this.state.flippedCards.includes(product.id) ? 'flipped' : ''}`}
              onMouseEnter={() => this.handleMouseEnter(product.id)}
              onMouseLeave={() => this.handleMouseLeave(product.id)}
            >
              <div className="card" onClick={() => this.flipCard(product.id)}>
                <div className="card-inner">
                  <div className="card-front" style={{ backgroundImage: `url(./public/img/${product.image})` }}>
                    {/* No need for content here */}
                  </div>
                  <div className="card-back" style={{ backgroundImage: `url(./public/flippedgif/${product.gif})`}}>
                    {/* Your card content here */}
                    <h3>{product.name}</h3>
                    <h4>{product.cardesc}</h4>
                    <p>{product.s1}</p>
                    <audio
                      controls
                      preload="auto"
                      ref={(audio) => { this.audioRefs[product.id] = audio; }}
                    >
                      <source src={`./public/songs/${product.s1Audio}`} type="audio/mpeg" />
                    </audio>
                    <br />
                    <button onClick={() => this.togglePopup(product)}>VIEW</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {this.state.showPopup && (
          <div className="popup">
            <div className="popup-inner" ref={this.popupRef}>
              <div className="popup-content">
                <div className='infocontent'>
                  <div dangerouslySetInnerHTML={{__html: this.state.popupDescription}}></div> {/* Card Description and Songs */}
                </div>
                <iframe
                  src={`https://open.spotify.com/embed/artist/${this.state.selectedProduct.spotify}`}
                  width="400"
                  height="420"
                  frameBorder="0"
                  allowTransparency="true"
                  allow="encrypted-media"
                  title="Spotify Player"
                  onClick={this.handleIframeClick}
                ></iframe>
                <button onClick={this.handlePopupClose} className='closeBtn'>CLOSE</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default Bands;
