import React, { useState } from 'react';
import { SERVER_ADDRESS } from "../env"
import i18n from "../i18n";

import globe from "../assets/img/globe.png"

const lngs = {
  en: { nativeName: 'English' },
  it: { nativeName: 'Italiano' }
};

const homePath = process.env.NODE_ENV === 'production'
  ? ''
  : 'home'

export default function Header() {

  const [currentLanguage, setCurrentLanguage] = useState(i18n.resolvedLanguage);

  const handleChangeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setCurrentLanguage(lng);
  };

  return (
    <header id="header" class="row">
      <div class="column column-80 column-offset-10 header-nav">
        <a href={`${SERVER_ADDRESS}`} class="underline"><button>Home</button></a>
        <a href={`${SERVER_ADDRESS}preproduction`} class="underline"><button>Preproduction</button></a>
        <a href={`${SERVER_ADDRESS}production`} class="underline"><button>Production</button></a>
        <a href={`${SERVER_ADDRESS}postproduction`} class="underline"><button>Postproduction</button></a>
      </div>

      <div class="dropdown">
        <button class="dropbtn"><img src={globe}></img></button>
        <div class="dropdown-content">
          {Object.keys(lngs).map((lng) => (
            <button
              key={lng}
              style={{ fontWeight: currentLanguage === lng ? 'bold' : 'normal' }}
              type="button"
              onClick={() => handleChangeLanguage(lng)}>

              {lngs[lng].nativeName}
            </button>
          ))}
        </div>
      </div>

    </header >
  )
}