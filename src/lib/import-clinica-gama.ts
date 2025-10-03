import { createClientFromInstagramPage } from './client-generator';

// Dados da Clínica Gama baseados na resposta da API
const CLINICA_GAMA_DATA = {
  pageId: '401347113060769',
  pageName: 'Clínica Gama - Ribeira do Pombal',
  accessToken: 'EAASCiZBZBPmPgBPlVIZCIrzWZAZAmNJVvugfKR6doN5Eu9ZCOHfBxfZBQmj1fs7gRmgu1AOqdF3gmW95fObmSC8ESClLKcEPn2Pxu0drOZCPDHEoHEqF5IAj0uhTaoxjKKUg1b8VRqlFtOX6SO7yJkgtvbzHZAl5XztsC4TjZABC8IWORTy596ZBQCjykFRiAU9qDlzZBdu06qwwZBA2LbazQIYFZC5iGZCimvtgrsRa5ZCmJ43UBB2QHILvCHgEi4jJQuPW'
};

export async function importClinicaGama() {
  try {
    const clientId = await createClientFromInstagramPage(
      CLINICA_GAMA_DATA.pageId,
      CLINICA_GAMA_DATA.pageName,
      CLINICA_GAMA_DATA.accessToken
    );
    
    console.log('✅ Clínica Gama importada com sucesso!');
    console.log(`📋 ID do Cliente: ${clientId}`);
    console.log(`🏥 Nome: ${CLINICA_GAMA_DATA.pageName}`);
    console.log(`🔑 Token: ${CLINICA_GAMA_DATA.accessToken.substring(0, 20)}...`);
    
    return clientId;
  } catch (error) {
    console.error('❌ Erro ao importar Clínica Gama:', error);
    throw error;
  }
}

// Função para importar todas as páginas da lista fornecida
export async function importAllPages() {
  const pages = [
    {
      pageId: '839433682576086',
      pageName: 'Panther Blazz',
      accessToken: 'EAASCiZBZBPmPgBPvbvYo2cYZAdErdKEWZCdGdWkX4oLfza2uSgLEE51jnHNEis58IR1iZC08YyuIHu99guEfoaBxB8IJOE9ED9bFzZAjjEl0594ft6eugSFCfiWpfLHuM0PflMIWWCA6lF4zq4tdaXcAm1VEgdXzPsf3ZBbr6tszcETB6J6WBe58IpFM1aXwRf7teaL3o7zg1nOhEPG1mRMuNZCbUkdgO04mSXvGVgPS0oK7Ug24TcgnOnGBBadX'
    },
    {
      pageId: '778543002001668',
      pageName: 'Ice Savor',
      accessToken: 'EAASCiZBZBPmPgBPm2cfoycWmxeKmSgLYb2SiddZCtWypBZAGYMkv33XukYUbREmkanWLq7N5Eby4NQy3tiL6ypOhZAOP2yYOm57Fq2HtxAglE0A0mSuJjVB9z1nx8uS7kuoGon4r2f1aGPJOuuxSTLknZCKTFoxYaZBOZAOq5ZBzLZC4ZCTuzIGCrwY8ElRnqcWt5PqxV1UeeiZANd3ESUOtZAHM8JssINRHJmOJlZCYnlitalbVwT254lyNFnVAwc6lq5'
    },
    {
      pageId: '768337943019641',
      pageName: 'Clínica Otto+',
      accessToken: 'EAASCiZBZBPmPgBPl5qhcUZBlxgIqNzCfimAoNxrF0JGzoBLLmq2IRMuhhdmTZAmJ274TDZCejszgb6JcnH3HMfZBGD12DpDcZA3ZAI3DIIshuVM4pdpc287o7XtKqCK6zpsuTTZAMF6Iue2QiZC9I0aQBR2PVw1xcU6VvouvBTx1zZAZChZAoTYQecc2DTd9YY38os3URaeVKVesZApr9FfealtKY1jNlzeEHp972CMPLsTVuas6z1MIvZCxPNdgkMFxsgz'
    },
    {
      pageId: '704589799407686',
      pageName: 'Pagina de teste',
      accessToken: 'EAASCiZBZBPmPgBPlVIZCIrzWZAZAmNJVvugfKR6doN5Eu9ZCOHfBxfZBQmj1fs7gRmgu1AOqdF3gmW95fObmSC8ESClLKcEPn2Pxu0drOZCPDHEoHEqF5IAj0uhTaoxjKKUg1b8VRqlFtOX6SO7yJkgtvbzHZAl5XztsC4TjZABC8IWORTy596ZBQCjykFRiAU9qDlzZBdu06qwwZBA2LbazQIYFZC5iGZCimvtgrsRa5ZCmJ43UBB2QHILvCHgEi4jJQuPW'
    },
    {
      pageId: '524393897434613',
      pageName: 'Shopping da Criança',
      accessToken: 'EAASCiZBZBPmPgBPi8Eu38PRwK0j8NtCzfoe4D0EemMhwtZCbyfsmVFFYgH8jmp5pbUxnG8YPfEOBRxJrTJ61K6fpiZCrTyswhVlRgIOMkXRE3j3VeZAQnEZAmZAQY7lgX9fbQfWSpYzND34ZCrHuVt7zRotj7mPGpMGz22SUZB3fNwj9HZC1GPXHicrqKsZCchxoTMCZARN9xtFFqHCDBWQpdnF73S9rcZABqJIVGDrFnd8fTZB9Gjpz2hovQ79OZBAhXCq'
    },
    {
      pageId: '623328377520302',
      pageName: 'Farmácia Megafarma Multmais',
      accessToken: 'EAASCiZBZBPmPgBPhdqLrUa7aCgvTjmGwMcrgUdob8TsiXZARPzr0kFYVB6AmXICWeH3yS3gAQnnZAqk73MZA2n0RIeq0C52aoWDpSyiUuj9eUJsDxopbV2MZBJcN5XDnl8qnMpI4aQQZBzioQUn7NZCpm8nTw0wRVqWMYDbPQFvaW5foZCN26uGJzxLeOZAxkOLRpF44OrRA3nEh5etkr57ASjgSlppCe5B1E5a4tj7pZBFYbU4MMyiKYa4bGxX8X8z'
    },
    {
      pageId: '511600935380953',
      pageName: 'Clean Saúde Rio Real',
      accessToken: 'EAASCiZBZBPmPgBPlOXukQcsTMQxpNwZBpujmfrWQESTN6h8e4SMz8lPUCB9KSpzMzvxxfXwNcW1tUbCeM5aUa3szRXjfs6tqNjidnynIYsphSG31ZCS0oRVYozVYzp0S3meu0Un2KE0XgZBunoYay3H3dPXNhfFYutLRAmplSUdAivn4DuWybYxxugENGZCeKDTFvYy4TrbBzSCzNdTB3JO2YeIWi7uZA0SZCPTdGKMtjhZBCfgrpLsl8f221B1E8'
    },
  {
    pageId: '401347113060769',
    pageName: 'Clínica Gama - Ribeira do Pombal',
    accessToken: 'EAASCiZBZBPmPgBPjI1bTRSId4OIqeIlhod7ZAxvw3UwRjVxGUNZC0nM84MSBA7s0cjKCGVmkewmnhnnpoeBij57adLWGuqfUKZC8s0eF55OAoGu7eg5ml7OOp0Ky3O3dcZB96YYu9DOtx0Y72B0eT6PYP9owpeZAVssrTrPNXFZBcfnZBIvT7ZCY9qu7czD18MdhChma8KLlvWklFjSVzsQwmBXDZBZARQIdUj8L80EMJJ7l1u7X9b8BOdLnneaQAQBA'
  },
    {
      pageId: '301561133034232',
      pageName: 'Centro Médico Bressan Bonfim',
      accessToken: 'EAASCiZBZBPmPgBPjI1bTRSId4OIqeIlhod7ZAxvw3UwRjVxGUNZC0nM84MSBA7s0cjKCGVmkewmnhnnpoeBij57adLWGuqfUKZC8s0eF55OAoGu7eg5ml7OOp0Ky3O3dcZB96YYu9DOtx0Y72B0eT6PYP9owpeZAVssrTrPNXFZBcfnZBIvT7ZCY9qu7czD18MdhChma8KLlvWklFjSVzsQwmBXDZBZARQIdUj8L80EMJJ7l1u7X9b8BOdLnneaQAQBA'
    },
    {
      pageId: '140860502443681',
      pageName: 'Dr. Bressan Bonfim',
      accessToken: 'EAASCiZBZBPmPgBPo3ZCANL68IZBlRXGE3y9LYoZAu7LcbTSEyJuA4ZAJ3ZC5R04ZADWQKnRQm9oTZALEEMd2SZC9933X5YLZCjGBHnPJvMh2mgchNMn1AxFs4pp501eaEg6FskRhyeN8hEpbKZCZCBTVPeJBLpWCZC6nxLIWzo5OmfKdvTZCAjkAf7ZCCmqMp2ahBwcn7PfoOxGwJajwmgM6NmmeZCznvNqTZAirHvgPmmTcakSMjxSa5KIuaeGGZADEbwwkIcZD'
    },
    {
      pageId: '102986028799656',
      pageName: 'Carlos Henrique Silva',
      accessToken: 'EAASCiZBZBPmPgBPg2XmOppDGb4pZAXh7eUU2FCKRC4sQhXGdMJ4F0RUHBduUi0dnmnevgZAB0YtrCr1ge1woBXqKDjnHDZB1QozY4O1Crcpo9PssTQIprqBM7hVUI3dXQmZBtvgao6Vd6BdgwGSL2JwZBXZCDnwhZBothojVZBRcZBrwYvvUMWKkpICTbq1LDy4uqyCyAyGZBZBEUjrax3ZB1anwNJt5ElJp5eG7BFgl8CZCgh83yhPG6XcghzFLlg8GeQZD'
    },
    {
      pageId: '338921743423931',
      pageName: 'Clean Saúde Esplanada',
      accessToken: 'EAASCiZBZBPmPgBPrFXocLN9NgKzV7PWKvkXfsWNqAad95lJmUBx0NqZCX0MRU3b3q6H8pZChbdNXD3rWPcZBIZABhz1LtdUolLx3Jdvyj9zyXxAu2hMjkMbpcsfmHNMHfYaV74f09nS7j9W5FLKmQ1zuFilaiBe4gRpQCe3ECtpbXyWffgO9p9gsh9zZAgaMENnmQ2DRTbZAqlDd3AKK4pYFZC2DWLQrJROEN65ZBIoVsizJ7f7FKa3ub2VLZBsdM8ZB'
    }
  ];

  const results = [];
  
  for (const page of pages) {
    try {
      const clientId = await createClientFromInstagramPage(
        page.pageId,
        page.pageName,
        page.accessToken
      );
      results.push({ success: true, clientId, pageName: page.pageName });
      console.log(`✅ ${page.pageName} importada com sucesso!`);
    } catch (error) {
      results.push({ success: false, error, pageName: page.pageName });
      console.error(`❌ Erro ao importar ${page.pageName}:`, error);
    }
  }
  
  return results;
}
