import { SERVER_ADDRESS } from "../env"
import i18n from "../i18n";

const lngs = {
  en: { nativeName: 'English' },
  it: { nativeName: 'Italiano' }
};

const homePath = process.env.NODE_ENV === 'production'
  ? ''
  : 'home'

export default function Header() {
  return (
    <header id="header" class="row">
      <div class="column column-80 column-offset-10 header-nav">
        <a href={`${SERVER_ADDRESS}`} class="underline"><button>Home</button></a>
        <a href={`${SERVER_ADDRESS}preproduction`} class="underline"><button>Preproduction</button></a>
        <a href={`${SERVER_ADDRESS}production`} class="underline"><button>Production</button></a>
        <a href={`${SERVER_ADDRESS}postproduction`} class="underline"><button>Postproduction</button></a>
      </div>

      <div>
        {Object.keys(lngs).map((lng) => (
          <button key={lng} style={{ fontWeight: i18n.resolvedLanguage === lng ? 'bold' : 'normal' }} type="submit" onClick={() => i18n.changeLanguage(lng)}>
            {lngs[lng].nativeName}
          </button>
        ))}
      </div>

    </header>
  )
}