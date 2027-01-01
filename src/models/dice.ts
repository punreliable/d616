const faces = [2, 3, 4, 5, 6, 'M'] as const

const dice = {
  roll() {
    return faces[Math.floor(Math.random() * faces.length)]
  }
}

export default dice
