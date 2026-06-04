// Nama: Hadyan Kholish Prasetio
// NIM: 24060123140197

describe('Pengujian Otentikasi (Login)', () => {
  it('DUPL-01-06: Gagal login dengan mengosongkan kolom Password', () => {
    cy.visit('https://ppl.gibsteam.site/login') 
    cy.get('input[name="email"]').type('nama@email.com')
    // Ga ada pass
    cy.get('button[type="submit"]').click()
    // cek Please fill out this field
    cy.get('input[type="password"]') 
      .invoke('prop', 'validationMessage')
      .should('eq', 'Please fill out this field.')
      // cek lokasi url 
    cy.url().should('include', '/login')
  })

})