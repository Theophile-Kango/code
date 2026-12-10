const findMedianSortedArrays = (nums1, nums2) => {
   // binary search on the smaller array
  if (nums1.length > nums2.length) {
    return findMedianSortedArrays(nums2, nums1);
  }

  const m = nums1.length;
  const n = nums2.length;
  const half = Math.floor((m + n + 1) / 2);   // size of the left half

  let low = 0;
  let high = m;

  while (low <= high) {
    const i = Math.floor((low + high) / 2);   // taken from nums1
    const j = half - i;                       // taken from nums2

    // values on each side of the split (Infinity when a side is empty)
    const left1  = i === 0 ? -Infinity : nums1[i - 1];
    const right1 = i === m ?  Infinity : nums1[i];
    const left2  = j === 0 ? -Infinity : nums2[j - 1];
    const right2 = j === n ?  Infinity : nums2[j];

    if (left1 <= right2 && left2 <= right1) {
      // correct split found
      if ((m + n) % 2 === 1) {
        return Math.max(left1, left2);
      }
      return (Math.max(left1, left2) + Math.min(right1, right2)) / 2;
    }

    if (left1 > right2) {
      high = i - 1;   // took too many from nums1
    } else {
      low = i + 1;    // took too few from nums1
    }
  }
}

console.log(findMedianSortedArrays([1,3],[2]));