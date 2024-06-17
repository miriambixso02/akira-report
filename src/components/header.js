import { SERVER_ADDRESS } from "../env"

const home = process.env.NODE_ENV === 'production'
  ? null
  : 'home'

export default function Header() {
  return (
    <header id="header" class="row">
      <div class="column column-80 column-offset-10 header-nav">
        <a href={`${SERVER_ADDRESS}${home}`}><button>Home</button></a>
        <a href={`${SERVER_ADDRESS}preproduction`}><button>Preproduction</button></a>
        <a href={`${SERVER_ADDRESS}production`}><button>Production</button></a>
        <a href={`${SERVER_ADDRESS}postproduction`}><button>Postproduction</button></a>
      </div>
    </header>
  )
}