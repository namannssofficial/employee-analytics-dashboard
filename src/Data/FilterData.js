const FilterData = {
  searchFields: ["name", "email", "username", "employeeCode", "designation"],

  departments: [
    "All",
    "Engineering",
    "HR",
    "Marketing",
    "Finance",
    "Operations",
    "Design",
    "Sales",
  ],

  employmentStatuses: ["All", "Active", "Inactive", "On Leave"],

  employmentTypes: ["All", "Full Time", "Contract"],

  workModes: ["All", "Remote", "Hybrid", "Office"],

  roleLevels: ["All", "Junior Level", "Mid Level", "Lead", "Manager", "Director"],

  locations: [
    "All",
    "New York, USA",
    "Chicago, USA",
    "Boston, USA",
    "Seattle, USA",
    "Austin, USA",
    "San Francisco, USA",
    "Denver, USA",
    "Miami, USA",
    "Las Vegas, USA",
  ],

  availabilities: ["All", "Available", "On Leave", "Released"],
};

export default FilterData;
