const Box = props => {
  const {className, text} = props
  return
  ;<div className={className}>
    <p>{text}</p>
  </div>
}

const element = (
  <div className='main-boxes-container'>
    <h1 className='heading'>Boxes</h1>
    <div className='boxes-container'>
      <Box className='small-box' text='small' />
      <Box className='medium-box' text='Medium' />
      <Box className='large-box' text='Large' />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
