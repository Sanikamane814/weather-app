
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";

export default function SearchBox({ onSearch }) {
  return (
    <div className="search-box">
      <TextField
        label="Enter city"
        variant="outlined"
        size="small"
        onChange={(e) => onSearch(e.target.value)}
        style={{ marginRight: "10px" }}
      />
    </div>
  );
}
