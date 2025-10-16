import React, { useEffect, useState } from "react";
import NewsItem from "./NewsItem";
import PropTypes from "prop-types";
import Spinner from "./Spinner";
import InfiniteScroll from "react-infinite-scroll-component";

const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const capFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  useEffect(() => {
    document.title = `${capFirstLetter(props.category)} - NewsVibe`;
    setPage(1);
    fetchNews(1);
  }, [props.searchQuery, props.category]); // 🆕 listen for search query & category changes

  const fetchNews = async (pageNum) => {
    setLoading(true);
    props.setProgress(10);

    let url = "";
    if (props.searchQuery && props.searchQuery.trim() !== "") {
      url = `https://newsapi.org/v2/everything?q=${props.searchQuery}&apiKey=ac318bb84077455686737d9890f039af&page=${pageNum}&pageSize=${props.pageSize}`;
    } else {
      url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=ac318bb84077455686737d9890f039af&page=${pageNum}&pageSize=${props.pageSize}`;
    }

    let data = await fetch(url);
    props.setProgress(40);
    let parsedData = await data.json();
    props.setProgress(70);

    setArticles(parsedData.articles);
    setTotalResults(parsedData.totalResults);
    setLoading(false);
    props.setProgress(100);
  };

  const fetchMoreData = async () => {
    const nextPage = page + 1;
    let url = "";
    if (props.searchQuery && props.searchQuery.trim() !== "") {
      url = `https://newsapi.org/v2/everything?q=${props.searchQuery}&apiKey=ac318bb84077455686737d9890f039af&page=${nextPage}&pageSize=${props.pageSize}`;
    } else {
      url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=ac318bb84077455686737d9890f039af&page=${nextPage}&pageSize=${props.pageSize}`;
    }

    let data = await fetch(url);
    let parsedData = await data.json();
    setPage(nextPage);
    setArticles(articles.concat(parsedData.articles));
    setTotalResults(parsedData.totalResults);
  };

  return (
    <div>
      <h1 className="text-center" style={{ margin: "35px 0px", marginTop: "90px" }}>
        {props.searchQuery
          ? `Search results for "${props.searchQuery}"`
          : `Top Headlines on ${capFirstLetter(props.category)}`}
      </h1>

      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={articles.length !== totalResults}
        loader={<Spinner />}
      >
        <div className="container">
          <div className="row">
            {articles?.map((element) => (
              <div className="col-md-4" key={element.url}>
                <NewsItem
                  title={element.title}
                  description={element.description}
                  imageUrl={element.urlToImage}
                  url={element.url}
                  author={element.author}
                  date={element.publishedAt}
                  source={element.source.name}
                />
              </div>
            ))}
          </div>
        </div>
      </InfiniteScroll>
    </div>
  );
};

News.defaultProps = {
  country: "in",
  pageSize: 8,
  category: "general",
};

News.propTypes = {
  country: PropTypes.string,
  pageSize: PropTypes.number,
  category: PropTypes.string,
  searchQuery: PropTypes.string,
};

export default News;
