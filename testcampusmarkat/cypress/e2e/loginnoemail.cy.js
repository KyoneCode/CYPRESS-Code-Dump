// Nama: Hadyan Kholish Prasetio
// NIM: 24060123140197

describe('Pengujian Otentikasi (Login)', () => {

  it('DUPL-01-05: Gagal login dengan mengosongkan kolom Email', () => {
    cy.visit('https://ppl.gibsteam.site/login') 
    // Ga ada email
    cy.get('input[type="password"]').type('password123')
    cy.get('button[type="submit"]').click()
    // cek Please fill out this field
    cy.get('input[name="email"]') 
      .invoke('prop', 'validationMessage')
      .should('eq', 'Please fill out this field.')
    // cek lokasi url 
    cy.url().should('include', '/login')
  })

})