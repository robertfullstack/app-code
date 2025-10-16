// VERSÃO APP

// import React, { useState, useEffect } from 'react';
// import { View, Text, StyleSheet, Alert, Button } from 'react-native';
// import { BarCodeScanner } from 'expo-barcode-scanner';

// // "Banco de dados" simples
// const produtos = [
//   { code: '12345', descricao: 'Cadeira Grande', loja: 'Loja 02' },
//   { code: '67890', descricao: 'Mesa Pequena', loja: 'Loja 01' },
//   { code: '11111', descricao: 'Estante Média', loja: 'Loja 03' },
// ];

// export default function HomeScreen() {
//   const [hasPermission, setHasPermission] = useState(null);
//   const [scanned, setScanned] = useState(false);
//   const [produtoAtual, setProdutoAtual] = useState(null);

//   useEffect(() => {
//     (async () => {
//       const { status } = await BarCodeScanner.requestPermissionsAsync();
//       setHasPermission(status === 'granted');
//     })();
//   }, []);

//   const handleBarCodeScanned = ({ data }) => {
//     setScanned(true);

//     // Verifica se o produto existe
//     const produto = produtos.find((p) => p.code === data);

//     if (produto) {
//       setProdutoAtual(produto);
//     } else {
//       Alert.alert('Produto não encontrado', `Código: ${data}`);
//       setProdutoAtual(null);
//     }
//   };

//   if (hasPermission === null) {
//     return <Text>Solicitando permissão da câmera...</Text>;
//   }
//   if (hasPermission === false) {
//     return <Text>Permissão da câmera negada.</Text>;
//   }

//   return (
//     <View style={styles.container}>
//       <BarCodeScanner
//         onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
//         style={StyleSheet.absoluteFillObject}
//       />

//       {produtoAtual && (
//         <View style={styles.infoBox}>
//           <Text style={styles.text}>Código: {produtoAtual.code}</Text>
//           <Text style={styles.text}>Produto: {produtoAtual.descricao}</Text>
//           <Text style={styles.text}>Loja: {produtoAtual.loja}</Text>
//         </View>
//       )}

//       {scanned && (
//         <Button title="Escanear novamente" onPress={() => setScanned(false)} />
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },
//   infoBox: {
//     position: 'absolute',
//     bottom: 100,
//     left: 20,
//     right: 20,
//     padding: 20,
//     backgroundColor: 'rgba(0,0,0,0.6)',
//     borderRadius: 10,
//   },
//   text: { color: '#fff', fontSize: 18, marginBottom: 5 },
// });


// VERSÃO WEB - EXPO
import React, { useState } from 'react';
import BarcodeScannerComponent from 'react-qr-barcode-scanner';

// "Banco de dados" de produtos
const produtos = [
  { code: '12345', descricao: 'Cadeira Grande', loja: 'Loja 02' },
  { code: '67890', descricao: 'Mesa Pequena', loja: 'Loja 01' },
  { code: '11111', descricao: 'Estante Média', loja: 'Loja 03' },
];

export default function HomeScreen() {
  const [produtoAtual, setProdutoAtual] = useState(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 50 }}>
      <BarcodeScannerComponent
        width={400}
        height={400}
        onUpdate={(err, result) => {
          if (result) {
            const produto = produtos.find((p) => p.code === result.text);
            if (produto) setProdutoAtual(produto);
            else alert(`Produto não encontrado! Código: ${result.text}`);
          }
        }}
      />

      {produtoAtual && (
        <div style={{ marginTop: 20, padding: 10, backgroundColor: '#eee', borderRadius: 5 }}>
          <p><strong>Código:</strong> {produtoAtual.code}</p>
          <p><strong>Produto:</strong> {produtoAtual.descricao}</p>
          <p><strong>Loja:</strong> {produtoAtual.loja}</p>
        </div>
      )}
    </div>
  );
}
