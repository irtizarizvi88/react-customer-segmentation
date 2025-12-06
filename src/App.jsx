import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {

  const users = [
    {
      img: 'https://images.unsplash.com/photo-1724627561609-9cd3facba8d4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWxzfGVufDB8fDB8fHww',
      intro: '',
      color: 'red',
      tag: 'Satisfied'
    },
    {
      img: 'https://images.unsplash.com/photo-1717068341198-95cce0b54b26?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWxzfGVufDB8fDB8fHww',
      intro: '',
      color: 'pink',
      tag: 'Underserved'
    },
    {
      img: 'https://images.unsplash.com/photo-1607080033776-63b372e37828?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fGZvb3RiYWxsZXJ8ZW58MHx8MHx8fDA%3D',
      intro: '',
      color: 'black',
      tag: 'Underbanked'
    },
    {
      img: 'https://images.unsplash.com/photo-1761839258623-e232e15f7ff3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8',
      intro: '',
      color: 'lightseagreen',
      tag: 'Undergo'
    },
     {
      img: 'https://plus.unsplash.com/premium_photo-1726862575087-a912a3af4843?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyMHx8fGVufDB8fHx8fA%3D%3D',
      intro: '',
      color: 'purple',
      tag: 'average'
    }
  ]
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App