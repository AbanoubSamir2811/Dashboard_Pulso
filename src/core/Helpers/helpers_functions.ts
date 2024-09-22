import { Timestamp } from "firebase/firestore";

class helpersFunctions {
  static getCurrentDate() {
    const dateWithoutTime = new Date(Date.now());
    dateWithoutTime.setHours(0, 0, 0, 0);
    const formattedTimestamp = Timestamp.fromDate(dateWithoutTime);
    return formattedTimestamp;
  }
  static getFormattedDate(timestamp) {
    const date = timestamp.toDate();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  }

  static isDateExpired(timestamp) {
    const date = timestamp.toDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);
    return date < today;
  }
}

export default helpersFunctions;
