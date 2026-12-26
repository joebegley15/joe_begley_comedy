// UPCOMING SHOWS. Add or edit entries here. `date` is YYYY-MM-DD.
// A show disappears automatically the day after its date (Central time).
export type Show = {
  date: string;
  city: string;
  venue: string;
  time: string;
  url: string;
};

export const shows: Show[] = [
  {
    date: "2027-01-14",
    city: "Austin, TX",
    venue: "Register to see address",
    time: "7:30 PM",
    url: "https://luma.com/13st97oz",
  },
  {
    date: "2027-01-22",
    city: "Bozeman, MT",
    venue: "Last Best Comedy",
    time: "7:00 PM & 9:00 PM",
    url: "https://tickets.lastbestcomedy.com/checkout/view-event/id/9625834/chk/af47546400e98e457650283fee95d859/?ref=lbc_website",
  },
  {
    date: "2027-01-23",
    city: "Bozeman, MT",
    venue: "Last Best Comedy",
    time: "9:00 PM",
    url: "https://tickets.lastbestcomedy.com/checkout/view-event/id/9685530/chk/29a1c5aac94359b7b98f53f15023f106/?ref=lbc_website",
  },
];
