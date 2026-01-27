# React Custom Hooks Exercise

Questo progetto è un esercizio pratico per imparare a creare e utilizzare custom hooks in React. Dimostra l'implementazione di diversi hook personalizzati per funzionalità comuni.

## Custom Hooks Implementati

### `useDate`
Un hook che restituisce la data e l'ora corrente, aggiornandosi automaticamente ogni secondo.

**Utilizzo:**
```jsx
const currentDate = useDate();
```

### `useSwitch`
Un hook che fornisce funzionalità di toggle/switch, restituendo lo stato corrente e una funzione per cambiarlo.

**Utilizzo:**
```jsx
const [isOn, toggle] = useSwitch();
```

### `useCustomPointer`
Un hook che crea un puntatore personalizzato che segue il movimento del mouse, rendendo un componente alle coordinate del cursore.

**Utilizzo:**
```jsx
const customPointer = useCustomPointer(<div>👆</div>);
```


## Tecnologie utilizzate

- **React** 19.1.1 - Libreria per la creazione di interfacce utente
- **Vite** 7.1.2 - Build tool e dev server
- **ESLint** - Linting del codice

