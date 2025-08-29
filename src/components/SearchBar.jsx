import React, { Component } from "react";
import "./SearchBar.css";

class SearchBar extends Component {
  constructor(props) {
    super(props);
    this.state = {
      query: "",
    };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  // Handle typing in the input
  handleChange(e) {
    this.setState({ query: e.target.value });
  }

  // Handle form submission
  handleSubmit(e) {
    e.preventDefault();
    const { query } = this.state;
    if (query.trim()) {
      this.props.onSearch(query); // Call parent handler
    }
  }

  render() {
    return (
      <div className="search-bar" onChange={this.handleSubmit}>
        <input
          type="text"
          placeholder="Search books by title..."
          value={this.state.query}
          onChange={this.handleChange}
        />
        <button type="submit">GO</button>
      </div>
    );
  }
}

export default SearchBar;
