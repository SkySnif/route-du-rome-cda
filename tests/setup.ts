// Configuration globale pour les tests
import { afterEach, beforeEach } from 'vitest'

// Nettoyer le DOM après chaque test
beforeEach(() => {
  document.body.innerHTML = ''
})

afterEach(() => {
  document.body.innerHTML = ''
})
