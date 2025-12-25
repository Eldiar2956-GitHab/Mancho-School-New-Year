import { useState } from 'react'

// Логотипы (vite.svg берем из папки public, поэтому путь начинается с /)
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg' 

// Изображения и иконки (строго по вашему списку файлов)
import glabBoxsKyr from './assets/Kyrgyzstan.png' 
import logo from './assets/Vector.png'
import Telefon from './assets/iPhone 12 Pro (Wooden Hands).png'
import ears from './assets/public_black_24dp 1.png'
import Apple from './assets/Vector (1).png'
import twoPhone from './assets/iPhone 14.png'
import podaroc from './assets/blue box 1.png'
import mackBuc from './assets/MacBook Pro 16.png'
import terminal from './assets/Group.png'
import map from './assets/map.png'
import frame from './assets/Frame 5516.png'


// Соцсети
import twith from './assets/Social icon (1).png'
import goolplay from './assets/Icon.png'
import feasbuc from './assets/Social icon.png'
import instagram from './assets/Social icon (2).png'
import linkidin from './assets/Social icon (3).png'
import YouTub from './assets/Social icon (4).png'
import Telegram from './assets/Social icon (5).png'


import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='galv_Boxs'>
      <img className='logo' alt="Logo" src={logo}/>
      <div className='HeaderMain'>
       <h1 className='cart'><img className='cartImg' alt='logo' src={logo}/> Карта</h1>
       <p className='info_cart'>Карта терминалов от Finik, исследуйте, отмечайте и 
        зарабатывайте баллы</p>
        <div className='boxs_flexs'>
        <nav className='boxsInfo'>
          <img alt="Wear" src={ears}/>
          <div className='text'>
            <p className='mini'>Go to the</p>
            <h3 className='maxs'>Web App</h3>
          </div>
        </nav>
          <nav className='boxsInfo'>
          <img alt="Google" src={goolplay}/>
          <div className='text'>
            <p className='mini'>GET IT ON</p>
            <h3 className='maxs'>Google Play</h3>
          </div>
        </nav>
        <nav className='boxsInfo'>
          <img alt="Apple" src={Apple}/>
          <div className='text'>
            <p className='mini'>Download on the</p>
            <h3 className='maxs'>App Store</h3>
          </div>
        </nav>
        </div>
      </div>
      <div className='PhoneIphon'>
          <div className='textIcon'>
            <nav>
              <h1 className='PhoneTextIconGlav'>Исследуйте</h1>
              <p className='PhoneTextParag'>Карта терминалов от Finik, исследуйте, отмечайте и зарабатывайте баллы</p>
            </nav>
            <nav>
              <h1 className='PhoneTextIconGlav'>Отмечайте</h1>
              <p className='PhoneTextParag'>Карта терминалов от Finik, исследуйте, отмечайте и зарабатывайте баллы</p>
            </nav>
            <nav>
              <h1 className='PhoneTextIconGlav'>Зарабатывай баллы</h1>
              <p className='PhoneTextParag'>Карта терминалов от Finik, исследуйте, отмечайте и зарабатывайте баллы</p>
            </nav>
          </div>
          <div className='ImageIconInfo'>
            <img className='ImagesPhone' alt='Iphone 12Pro' src={Telefon}/>
          </div>
        </div>
    </div>


    <div className='twoGlavBoxs'>
      <div className='infoGamming'>
        <img alt='twoPhon' src={twoPhone} className='twoPhone'/>
        <main><span className='PlayInfo'>Играй.</span>
        <p className='playtInfoGamm'>Увлекательная игра</p></main>
      </div>
      <div className='infoPresent'>
        <div className='ParsentText'>
          <div className='textParsent'>
            <h1 className='textH1'>
            <span className='textGlavInfo'>Обменивай.</span> 
            <p className='textParagrafBoxs'>Получай подарки</p>
            </h1>
          </div>
        </div>
        <img alt="parsent" className='parsent' src={podaroc}/>
      </div>
      <div className='MacbucInfo'>
        <img alt="MacBug" src={mackBuc} className='macBuc'/>
        <div className='textMacBuc'>
             <main><span className='parsentMacBuc'>Везде.</span>
        <p className='playtInfoGamm'> На всех платформах</p></main>
        </div>
      </div>
      <div className='Terinal_info'>
        <img alt='terminal' src={terminal} className='terminal'/>
          <main><span className='PlayInfo'>Оглянись.</span>
        <p className='terminalPlay'> Терминалы везде</p></main>
      </div>
      <div className='CartInfo'>
        <img className='imgMap' src={map} alt="map"/>
        <div className='MapBocx'><span className='MapTeg'>Отмечай.</span>
        <p className='MapParagraf'> Мы поставим терминал</p></div>
      </div>
      <img alt='Most' src={frame} className='most'/>
    </div>
    <div className='Header'>
      <div className='Logo_Info'>
        <h1><img alt='logo' src={logo} className='HeaderLogo'/>Finik</h1>
        <div className='infoText'>
          <p className='textParagref'>Удобное и надежное отечественное приложение для оплаты в Кыргызстане</p>
        </div>
        <p className='ParagrafText'>©2022 Averspay
          <p className='ParagrafText'>Лицензия НБКР № 3006010615, № 2006010615 от 06.02.2015</p></p>
      </div>
      <div className='Info_Product'>
        <p className='textInfo'>Продукт</p>
        <p className='textParagraf'>Кошелек</p>
        <p className='textParagraf'>Терминалы</p>
        <p className='textParagraf'>Эквайринг</p>
      </div>
      <div className='About'>
        <p className='textInfo'>О нас</p>
        <p className='textParagraf'>Компаний</p>
        <p className='textParagraf'>Документы</p>
      </div>
      <div className='Web_Info'>
        <img alt='fasbuc' src={feasbuc} className='feasbuc'/>
        <img alt='twitch' src={twith} className='twith'/>
        <img alt='instagram' src={instagram} className='instagram'/>
        <img alt='youtub' src={YouTub} className='youtub'/>
        <img alt='telegram' src={Telegram} className='telegram'/>
      </div>
    </div>
    </>
  )
}

export default App
