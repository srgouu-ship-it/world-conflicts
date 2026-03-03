import { useState, useEffect } from 'react';

const BASE = 'https://api.reliefweb.int/v1';

export function useReliefWebReports(conflictName) {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!conflictName) return;
    setLoading(true);
    const query = encodeURIComponent(conflictName.split('–')[0].split('/')[0].trim());
    fetch(`${BASE}/reports?appname=WorldConflictsMap&query[value]=${query}&limit=5&fields[include][]=title&fields[include][]=date&fields[include][]=url_alias&sort[]=date:desc`)
      .then(r => r.json())
      .then(d => setReports(d.data || []))
      .catch(() => setReports([]))
      .finally(() => setLoading(false));
  }, [conflictName]);

  return { reports, loading };
}

export function useReliefWebCrises() {
  const [crises, setCrises] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${BASE}/disasters?appname=WorldConflictsMap&limit=20&fields[include][]=name&fields[include][]=date&fields[include][]=country&fields[include][]=type&sort[]=date:desc&filter[field]=type.name&filter[value]=Complex+Emergency`)
      .then(r => r.json())
      .then(d => setCrises(d.data || []))
      .catch(() => setCrises([]))
      .finally(() => setLoading(false));
  }, []);

  return { crises, loading };
}
