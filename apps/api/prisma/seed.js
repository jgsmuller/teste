const { PrismaClient } = require('@prisma/client'); const prisma = new PrismaClient()
async function main() {
  await prisma.order.deleteMany(); await prisma.certificate.deleteMany(); await prisma.product.deleteMany(); await prisma.supplier.deleteMany()
  const s1 = await prisma.supplier.create({ data: {
    name:'Shenzhen Solar Co.', country:'China', verified:true, rating:4.7, tags:['Energia Solar','ISO9001','CE'],
    certificates:{ create:[{name:'ISO9001'},{name:'CE'}] },
    products:{ create:[ {name:'Painel Solar 500W', priceUsd:250, moq:50, certs:['CE','IEC']}, {name:'Inversor 5kW', priceUsd:480, moq:20, certs:['CE']} ] }
  }})
  const s2 = await prisma.supplier.create({ data: {
    name:'Hangzhou Smart Home Ltd', country:'China', verified:true, rating:4.5, tags:['Eletrônicos','FCC','RoHS'],
    certificates:{ create:[{name:'FCC'},{name:'RoHS'}] },
    products:{ create:[ {name:'Câmera Wi‑Fi', priceUsd:32, moq:100, certs:['FCC','RoHS']} ] }
  }})
  await prisma.supplier.create({ data: {
    name:'Ningbo Textiles', country:'China', verified:false, rating:4.1, tags:['Têxtil'],
    certificates:{ create:[{name:'OEKO-TEX'}] },
    products:{ create:[ {name:'Malha Algodão 180g', priceUsd:5, moq:500, certs:['OEKO-TEX']} ] }
  }})
  console.log('Seed concluído:', s1.name, s2.name)
}
main().catch(e => { console.error(e); process.exit(1) }).finally(async () => { await prisma.$disconnect() })
