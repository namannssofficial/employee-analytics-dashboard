const SortData = {
  defaultSort: {
    label: "Name A-Z",
    key: "name",
    order: "asc",
  },

  options: {

    nameDesc: {
      label: "Name Z-A",
      key: "name",
      order: "desc",
    },

    salaryHighToLow: {
      label: "Salary High-Low",
      key: "salary",
      order: "desc",
    },

    salaryLowToHigh: {
      label: "Salary Low-High",
      key: "salary",
      order: "asc",
    },

    joiningDateNewest: {
      label: "Newest Joining",
      key: "joiningDate",
      order: "desc",
    },

    joiningDateOldest: {
      label: "Oldest Joining",
      key: "joiningDate",
      order: "asc",
    },

    experienceHighToLow: {
      label: "Experience High-Low",
      key: "experience",
      order: "desc",
    },

    ratingHighToLow: {
      label: "Rating High-Low",
      key: "performanceRating",
      order: "desc",
    },
  },
};

export default SortData;
