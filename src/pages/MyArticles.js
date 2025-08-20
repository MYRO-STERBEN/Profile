import React, { useState } from "react";
import { Table, Badge, Pagination, Card } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';

const articlesData = [
  { id: 1, title: "React Basics", status: "published", date: "5 August, 2024" },
  { id: 2, title: "Advanced React", status: "draft", date: "15 August, 2024" },
  { id: 3, title: "React Router", status: "review", date: "7 September, 2024" },
  { id: 4, title: "React with Bootstrap", status: "published", date: "17 September, 2024" },
  { id: 5, title: "Creating Website with React", status: "draft", date: "26 September, 2024" },
  { id: 6, title: "Context API", status: "published", date: "1 January, 2025" },
  { id: 7, title: "Algorithms", status: "review", date: "13 July, 2025" },
  { id: 8, title: "Digital Logic Design", status: "published", date: "12 February, 2025" },
];

// Function to return colored pill badges
const getStatusBadge = (status) => {
  switch (status) {
    case "published":
      return <Badge bg="success" pill>Published</Badge>;
    case "draft":
      return <Badge bg="warning" pill>Draft</Badge>;
    case "review":
      return <Badge bg="info" pill>Review</Badge>;
    default:
      return <Badge bg="secondary" pill>{status}</Badge>;
  }
};

function MyArticles() {
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 3;

  const indexOfLast = currentPage * articlesPerPage;
  const indexOfFirst = indexOfLast - articlesPerPage;
  const currentArticles = articlesData.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(articlesData.length / articlesPerPage);

  return (
    <div>
      <h2 className="mb-4">My Articles</h2>
      <Card className="p-3 shadow-sm">
        {/* Table with borders */}
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {currentArticles.map((article) => (
              <tr key={article.id}>
                <td>{article.id}</td>
                <td>{article.title}</td>
                <td>{getStatusBadge(article.status)}</td> {/* Status displayed as a badge */}
                <td>{article.date}</td>
              </tr>
            ))}
          </tbody>
        </Table>

        {/* Horizontal Pagination */}
        <div className="d-flex justify-content-center mt-3">
          <Pagination>
            {[...Array(totalPages)].map((_, index) => (
              <Pagination.Item
                key={index + 1}
                active={index + 1 === currentPage}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </Pagination.Item>
            ))}
          </Pagination>
        </div>
      </Card>
    </div>
  );
}

export default MyArticles;


