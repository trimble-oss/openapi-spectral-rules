module.exports = (input) => {
  const re =
    /^https:\/\/(?:[a-z0-9-]+(?:\.[a-z0-9-]+)*\.)?(?:api\.trimble\.com|trimblecloud\.com)\/(?:[a-z0-9-]+)\/(?:[a-z0-9-]+)\/v[1-9][0-9]*\/?$/;

  for (let index in input) {
    let url = input[index]["url"];

    if (!re.test(url))
      return [
        {
          message: "All API URLs should follow Cloud URl Structure summary",
        },
      ];
  }
};
