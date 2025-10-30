// Manual MSW initialization for debugging
console.log('🔧 Manual MSW initialization...')

import('/mocks/browser.js').then(({ worker }) => {
  worker.start().then(() => {
    console.log('✅ MSW manually started!')
  })
}).catch(console.error)