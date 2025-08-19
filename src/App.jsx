import { useState, useRef } from "react";
import {
  Box,
  Grid,
  Container,
  Button,
  TextField,
  MenuItem,
  Typography,
} from "@mui/material";
import QuotationTable from "./QuotationTable";

const products = [
  { code: "p001", name: "Product A", price: 100 },
  { code: "p002", name: "Product B", price: 200 },
  { code: "p003", name: "Product C", price: 150 },
  { code: "p004", name: "Product D", price: 250 },
];

function App() {
  const itemRef = useRef();
  const ppuRef = useRef();
  const qtyRef = useRef();
  const discountRef = useRef();

  const [dataItems, setDataItems] = useState([]);
  const [ppu, setPpu] = useState(products[0].price);

  const addItem = () => {
    const selectedProduct = products.find(
      (v) => itemRef.current.value === v.code
    );

    const newItem = {
      item: selectedProduct.name,
      ppu: parseFloat(ppuRef.current.value),
      qty: parseInt(qtyRef.current.value),
      discount: parseFloat(discountRef.current.value) || 0,
    };

    const existingItemIndex = dataItems.findIndex(
      (item) => item.item === newItem.item && item.ppu === newItem.ppu
    );

    if (existingItemIndex !== -1) {
      const newDataItems = [...dataItems];
      const existingItem = newDataItems[existingItemIndex];
      existingItem.qty += newItem.qty;
      existingItem.discount += newItem.discount;
      setDataItems(newDataItems);
    } else {
      setDataItems([...dataItems, newItem]);
    }
  };

  const deleteByIndex = (index) => {
    const newDataItems = [...dataItems];
    newDataItems.splice(index, 1);
    setDataItems(newDataItems);
  };

  const clearAll = () => {
    setDataItems([]);
  };

  const productChange = () => {
    const selectedProduct = products.find(
      (v) => itemRef.current.value === v.code
    );
    setPpu(selectedProduct.price);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Box
            sx={{
              p: 3,
              backgroundColor: "#e4e4e4",
              borderRadius: 2,
              height: "100%",
            }}
          >
            <Typography variant="h6" gutterBottom>
              Add Product
            </Typography>

            <TextField
              select
              label="Item"
              inputRef={itemRef}
              onChange={productChange}
              fullWidth
              sx={{ mb: 2 }}
              defaultValue={products[0].code}
            >
              {products.map((p) => (
                <MenuItem key={p.code} value={p.code}>
                  {p.name}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Price Per Unit"
              type="number"
              inputRef={ppuRef}
              value={ppu}
              onChange={(e) => setPpu(parseFloat(e.target.value))}
              fullWidth
              sx={{ mb: 2 }}
            />

            <TextField
              label="Quantity"
              type="number"
              inputRef={qtyRef}
              defaultValue={1}
              fullWidth
              sx={{ mb: 2 }}
            />

            <TextField
              label="Discount"
              type="number"
              inputRef={discountRef}
              defaultValue={0}
              fullWidth
              sx={{ mb: 2 }}
            />

            <Button variant="contained" fullWidth onClick={addItem}>
              Add
            </Button>
          </Box>
        </Grid>

        <Grid item xs={12} md={8}>
          <QuotationTable
            data={dataItems}
            deleteByIndex={deleteByIndex}
            clearAll={clearAll}
          />
        </Grid>
      </Grid>
    </Container>
  );
}

export default App;