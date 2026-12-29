import tempfile,unittest
from pathlib import Path
from scripts.validate_data import validate_file

class DataValidationTests(unittest.TestCase):
 def test_empty_unvalidated_catalog_is_valid(self):
  with tempfile.TemporaryDirectory() as directory:
   path=Path(directory)/"sem.json"
   path.write_text('{"semester":"2027-1","activities":[]}',encoding="utf-8")
   self.assertEqual(validate_file(path,"2027-1"),[])
 def test_rejects_invalid_block_interval(self):
  with tempfile.TemporaryDirectory() as directory:
   path=Path(directory)/"sem.json"
   a={"id":"x","nrc":"N1","courseCode":"C1","courseName":"Course","section":"1","activityType":"Teoría","professors":[],"modality":"Virtual","room":None,"blocks":[{"day":8,"start":"11:00","end":"10:00"}],"linkedNrcs":[],"vacancies":None}
   path.write_text(__import__('json').dumps({"semester":"2027-1","activities":[a]}),encoding="utf-8")
   errors=validate_file(path,"2027-1")
   self.assertTrue(any('invalid day' in error for error in errors))
   self.assertTrue(any('end must follow' in error for error in errors))
if __name__=="__main__":unittest.main()
