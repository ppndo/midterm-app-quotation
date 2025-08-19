import { Container, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Button, Box, } from '@mui/material';
import { MdClear } from 'react-icons/md';
import { BsFillTrashFill } from 'react-icons/bs';
import { CiShoppingCart } from 'react-icons/ci';

function QuotationTable({ data, deleteByIndex, clearAll }) {
  if (!data || data.length === 0) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography variant="h4">Quotation</Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          <CiShoppingCart /> No items
        </Typography>
      </Container>
    );
  }

  // Calculate amount with fixed discount: (qty * ppu) - discount
  const calculateAmount = (item) => (item.qty * item.ppu) - (item.discount || 0);

  // Calculate total by summing up the amounts
  const total = data.reduce((acc, v) => acc + calculateAmount(v), 0);
  
  // Calculate total discount by summing up the fixed discounts
  const totalDiscount = data.reduce((acc, v) => acc + (v.discount || 0), 0);

  return (
    <Container sx={{ mt: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h4">Quotation</Typography>
        <Button
          variant="outlined"
          color="error"
          startIcon={<MdClear />}
          onClick={clearAll}
        >
          Clear
        </Button>
      </Box>
      <TableContainer component={Paper} sx={{ mt: 2, borderRadius: 2, boxShadow: 3 }}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
            <TableRow>
              <TableCell align="center">🗑️</TableCell>
              <TableCell align="center"><strong>Qty</strong></TableCell>
              <TableCell><strong>Item</strong></TableCell>
              <TableCell align="right"><strong>Price/Unit</strong></TableCell>
              <TableCell align="right"><strong>Discount</strong></TableCell>
              <TableCell align="right"><strong>Amount</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((v, i) => (
              <TableRow
                key={i}
                sx={{
                  '&:nth-of-type(odd)': { backgroundColor: '#fafafa' },
                  '&:hover': { backgroundColor: '#e3f2fd' },
                }}
              >
                <TableCell align="center">
                  <IconButton onClick={() => deleteByIndex(i)} color="error">
                    <BsFillTrashFill />
                  </IconButton>
                </TableCell>
                <TableCell align="center">{v.qty}</TableCell>
                <TableCell>{v.item}</TableCell>
                <TableCell align="right">{v.ppu.toFixed(2)}</TableCell>
                <TableCell align="right">{v.discount.toFixed(2)}</TableCell>
                <TableCell align="right">{calculateAmount(v).toFixed(2)}</TableCell>
              </TableRow>
            ))}

            {/* Total Discount Row */}
            <TableRow sx={{ backgroundColor: '#f0f0f0' }}>
              <TableCell colSpan={4} align="right"><strong>Total Discount</strong></TableCell>
              <TableCell align="right">- {totalDiscount.toFixed(2)}</TableCell>
            </TableRow>
            
            {/* Total Row */}
            <TableRow sx={{ backgroundColor: '#f0f0f0' }}>
              <TableCell colSpan={4} align="right"><strong>Total</strong></TableCell>
              <TableCell align="right"><strong>{total.toFixed(2)}</strong></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}

export default QuotationTable;