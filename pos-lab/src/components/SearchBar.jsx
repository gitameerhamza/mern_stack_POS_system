import { Search } from 'lucide-react'

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-wrap">
      <Search className="search-icon" size={18} aria-hidden="true" />
      <input
        id="product-search"
        type="search"
        placeholder="Search by name or category"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="search-input"
      />
    </div>
  )
}
